# larpit Helm chart

Deploys larp.fi: a Next.js Deployment (with a Prisma migration init container), the hourly
Larppikuvat.fi sync CronJob, and a per-namespace Gateway with HTTPRoutes whose TLS certificate
cert-manager issues from the Gateway's `cert-manager.io/cluster-issuer` annotation.
`.github/workflows/cicd.yaml` runs `helm upgrade --install larpit chart` into
`larpit-production` on every push to main.

## Images

`docker-bake.hcl` builds three images from the Dockerfile, all tagged with the short commit SHA:

- `ghcr.io/con2/larpit-fi:<sha>`: the Next.js standalone server.
- `ghcr.io/con2/larpit-fi:<sha>-migrate`: the migration init container, with only the Prisma
  ORM engine packages and the migrations.
- `ghcr.io/con2/larpit-fi:<sha>-builder`: the full build stage with `node_modules` and `src`.
  The sync CronJob runs from it, because the standalone image has no `src/bin`.

## Migrations

The init container runs `src/bin/deploy-migrate.sh`: `migration check`, then `db migrate`, both
through `src/bin/migrate.mjs` (the ORM command family only). `db migrate` replays the on-disk
migration graph from the database's contract signature; it never plans anything itself.

Prisma keeps its own records in the schema `prisma`: `signatures` (which contract the database
was last brought to), `ledger` and `contract`.

### One-time cutover from Prisma 7

The Prisma 7 migration history (`_prisma_migrations`) is unknown to Prisma 8, so a database that
predates the Prisma 8 build has no signature and `db migrate` refuses it. Sign it once at the
baseline migration, whose contract describes exactly the schema the last Prisma 7 migration left
behind. Do this before deploying the first Prisma 8 build, from a pod with the migrate image:

```sh
kubectl -n larpit-production run larpit-sign --rm -it --restart=Never \
  --image=ghcr.io/con2/larpit-fi:<short sha>-migrate \
  --overrides='{"spec":{"containers":[{"name":"sign","image":"ghcr.io/con2/larpit-fi:<short sha>-migrate","command":["node","src/bin/migrate.mjs","db","sign","20260926T1125_baseline"],"envFrom":[{"secretRef":{"name":"larpit"}}]}]}}'
```

`db sign` verifies the live schema against that contract before writing the signature, so it fails
rather than mislabels a database that does not match. The deploy then applies every migration
after the baseline. Drop the leftover `_prisma_migrations` table whenever convenient; Prisma 8
tolerates unmanaged tables.

### The move from Prisma 8 rc.25 to rc.28

Prisma 8.0.0-rc.26 changed how every contract hash is computed and moved Prisma's records from
the schema `prisma_contract` to `prisma`. A database that rc.25 or earlier signed therefore names
a hash that is no longer in the migration graph. `deploy-migrate.sh` handles it: when
`db verify --signature-only` reports the situation `releaseCandidateSchema`, it runs
`db sign --no-advance-ref` before `db migrate`. `db sign` moves the records, checks the live
schema against the contract and only then writes the signature. The first rollout on rc.28 moved
the head from `35f37c21…` to `9f14d3ec…`.

- **Roll forward only.** A build from before the upgrade does not see the records in `prisma`:
  its init container would create an empty `prisma_contract` and apply every migration again from
  the first. Never `helm rollback` to, or redeploy, a commit older than the upgrade.
- If a rollout stops after the records moved but before the signature was written, the next
  `db migrate` fails with `MIGRATION.SIGNATURE_NOT_IN_GRAPH` and the guard no longer fires. Sign
  by hand, then roll out again:

  ```sh
  kubectl -n larpit-production run larpit-sign --rm -it --restart=Never \
    --image=ghcr.io/con2/larpit-fi:<short sha>-migrate \
    --overrides='{"spec":{"containers":[{"name":"sign","image":"ghcr.io/con2/larpit-fi:<short sha>-migrate","command":["node","src/bin/migrate.mjs","db","sign","--no-advance-ref"],"envFrom":[{"secretRef":{"name":"larpit"}}]}]}}'
  ```

  Without an argument `db sign` signs the current contract, which is right only when no migration
  is pending on the database. Otherwise name the directory of the last migration it has applied
  (`db sign --no-advance-ref <migration directory>`), and the rollout applies the rest.

- Once production has rolled out on rc.28, remove the guard from `deploy-migrate.sh`: left in
  place it does nothing, but it is one more thing to read.

Prisma states that the hash rules do not change again within Prisma 8, so later upgrades should
not need any of this.

## Prerequisites per namespace

```sh
kubectl create namespace larpit-production
kubectl -n larpit-production create secret generic larpit \
  --from-literal=DATABASE_URL='postgresql://larpit:...@postgres-rw.postgres.svc.cluster.local:5432/larpit?sslmode=disable' \
  --from-literal=AUTH_SECRET="$(openssl rand -base64 32)" \
  --from-literal=KOMPASSI_OIDC_CLIENT_ID=... \
  --from-literal=KOMPASSI_OIDC_CLIENT_SECRET=...
```

The Kompassi OIDC client must allow the redirect URI `https://<hostname>/api/auth/callback/kompassi`.

The database is the shared CloudNativePG cluster on qb; the role, database and password come
from `infrastructure/kubernetes/postgres/README.md`, and its `update-secret.sh` writes
`DATABASE_URL`, `DATABASE_URL_POOLED` and `DATABASE_URL_REPLICA` into this Secret. Connections
stay on the pod network and use `sslmode=disable`, because the operator rotates its own CA and
nothing on qb keeps a copy of it fresh in this namespace.

With `databasePooled: true` (production) the Next.js server takes `DATABASE_URL_POOLED`, the
PgBouncer pooler in transaction mode, as its `DATABASE_URL`. Its `pg.Pool` holds up to 10
connections per process open while idle; through the pooler those cost the shared database
nothing. The migrate init container and the sync CronJob keep the direct URL. Nothing here needs
session state: Prisma's migration lock is `pg_advisory_xact_lock` and `pg` sends unnamed
statements.

`DATABASE_URL_REPLICA` is optional. When set, the public read paths (front page, larp pages,
listing, calendar, search, stats, the public API) query it and everything else still uses
`DATABASE_URL`; when unset, all queries go to `DATABASE_URL`. On qb it points at the
`postgres-ro` service, which has only the streaming replicas behind it.

For a database reached over the internet, use `sslmode=verify-full`, not `require`. `pg` treats
`require`, `prefer` and `verify-ca` as aliases for `verify-full` today and only warns about
them, but a future major version will give them their libpq meaning, which skips hostname
verification.

## Field ownership after the adoption from kubectl

The Deployment, Service and CronJob were adopted from kubectl-applied manifests. Helm installs
with server-side apply, and a field that Helm has not changed since the adoption is still owned by
the placeholder `before-first-apply`. The first deploy that changes such a field fails with
`Apply failed with 1 conflict: conflict with "before-first-apply"`. Deploy that one change by hand
with `--force-conflicts` (the CI command from `.github/workflows/cicd.yaml` plus the flag); Helm
then owns the field and later deploys need nothing special.

## Request body limit

The `app` HTTPRoute caps request bodies at 1 MB with a Traefik Middleware. An HTTPRoute can only
reference Middlewares in its own namespace, so the chart has its own copy instead of the
cluster-wide `default/body-1m`.

## Header images in S3 (Garage)

Header images of larp pages and content pages live in the `larpit` bucket on the cluster's
Garage (`infrastructure/kubernetes/garage/README.md`). Browsers PUT originals straight to the
bucket with presigned URLs, because the 1 MB request body limit above rules out uploading
through the app, and fetch every image through presigned URLs, so nothing in the bucket is
public. With `s3.bucket` empty the feature is hidden.

One-time setup, from a machine with cluster access:

```sh
kubectl -n garage exec garage-0 -- /garage bucket create larpit
kubectl -n garage exec garage-0 -- /garage key create larpit            # prints key ID and secret
kubectl -n garage exec garage-0 -- /garage bucket allow --read --write --owner larpit --key larpit
kubectl -n garage exec garage-0 -- /garage bucket allow --read larpit --key garage-backup-reader
kubectl -n larpit-production patch secret larpit -p '{"stringData":{"S3_ACCESS_KEY_ID":"…","S3_SECRET_ACCESS_KEY":"…"}}'
# once per bucket, CORS for presigned PUTs from the site origin:
AUTH_URL=https://larp.fi S3_ENDPOINT=https://garage.con2.fi S3_BUCKET=larpit S3_ACCESS_KEY_ID=… S3_SECRET_ACCESS_KEY=… npm run s3:setup
```

`--owner` is what lets the key set the bucket's CORS rules in `s3:setup`. `--write` implies
delete, which replacing and removing header images need. The `garage-backup-reader` grant and
the `larpit` lines in the Garage backup CronJobs put the bucket in the off-site mirror.

Patch the Secret before deploying a release that sets `s3.bucket`; the server refuses header
image requests while the keys are missing.
