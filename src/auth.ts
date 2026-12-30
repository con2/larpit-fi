import NextAuth, { type DefaultSession, type NextAuthConfig } from "next-auth";
import { encode as defaultEncode } from "next-auth/jwt";

import { authSecret, kompassiOidc } from "@/config";
import { db } from "@/prisma/db";

// Assumed to match the validity period of the Kompassi access token.
const fallbackMaxAgeSeconds = 10 * 60 * 60;

const kompassiProvider = "kompassi";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string;
  }
}

interface KompassiProfile {
  sub: string;
  name?: string;
  email?: string;
  email_verified?: boolean;
}

/**
 * Finds the larp.fi user for a Kompassi identity, creating the user and the account link on
 * first sign-in. An account row (provider + subject) is the authoritative link; a user without
 * one for this subject is matched by email, which the signIn callback has required Kompassi to
 * have verified.
 */
async function resolveUser(profile: KompassiProfile): Promise<string> {
  const email = profile.email ?? "";
  const account = await db.orm.public.Account.first({
    provider: kompassiProvider,
    providerAccountId: profile.sub,
  });
  if (account) {
    await syncEmail(account.userId, email);
    return account.userId;
  }

  const user = email
    ? await db.orm.public.User.upsert({
        create: { email, name: profile.name ?? null },
        update: {},
        conflictOn: ["email"],
      })
    : await db.orm.public.User.create({ email, name: profile.name ?? null });

  await db.orm.public.Account.create({
    userId: user.id,
    type: "oidc",
    provider: kompassiProvider,
    providerAccountId: profile.sub,
  });
  return user.id;
}

/**
 * Keeps the user's email in step with Kompassi, which is where the user changes it. If another
 * larp.fi user already holds the new address, the old one is kept rather than failing sign-in.
 */
async function syncEmail(userId: string, email: string) {
  if (!email) return;
  const holder = await db.orm.public.User.first({ email });
  if (holder) return; // either already up to date or taken by someone else
  await db.orm.public.User.where({ id: userId }).updateFirst({ email });
}

const config: NextAuthConfig = {
  secret: authSecret,
  // The app is only ever reached through the cluster ingress, which sets the Host header itself.
  trustHost: true,
  providers: [
    {
      id: kompassiProvider,
      name: "Kompassi",
      type: "oidc",
      // PKCE binds the code to this login, nonce binds the ID token to it; PKCE alone is the default.
      checks: ["pkce", "state", "nonce"],
      profile(profile: KompassiProfile) {
        return {
          id: profile.sub,
          name: profile.name ?? null,
          email: profile.email ?? null,
          image: null,
        };
      },
      ...kompassiOidc,
    },
  ],
  // A denied or failed sign-in lands here with ?error=<type> instead of on Auth.js' own page.
  pages: { error: "/sign-in-error" },
  session: { strategy: "jwt", maxAge: fallbackMaxAgeSeconds },
  jwt: {
    maxAge: fallbackMaxAgeSeconds,
    // Make the session JWT expire together with the Kompassi access token it was issued for.
    encode(params) {
      const exp = params.token?.exp;
      const maxAge =
        typeof exp === "number"
          ? exp - Math.floor(Date.now() / 1000)
          : params.maxAge;
      return defaultEncode({ ...params, maxAge });
    },
  },
  logger: {
    error(error) {
      // Expected once the JWT outlives the Kompassi access token; the user simply signs in again.
      if (error.name === "JWTSessionError") return;
      console.error(error);
    },
  },
  callbacks: {
    // Users are matched to Kompassi identities by email, so an unverified email must not sign in.
    signIn({ profile }) {
      return (profile as KompassiProfile | undefined)?.email_verified === true;
    },
    async jwt({ token, account, profile }) {
      if (account && profile) {
        if (typeof account.expires_at === "number") {
          token.exp = account.expires_at;
        }
        const kompassi = profile as KompassiProfile;
        token.userId = await resolveUser(kompassi);
        token.email = kompassi.email ?? token.email;
      }
      return token;
    },
    session({ session, token }) {
      session.user = { ...session.user, id: token.userId ?? "" };
      return session;
    },
  },
};

export const { handlers, auth } = NextAuth(config);
