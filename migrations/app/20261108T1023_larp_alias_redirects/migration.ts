#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/d70807e05cb6d645f3012eca70fca42dfd114bf326f5b8620fe7333da61cd1a5/contract';
import endContract from '../../snapshots/d70807e05cb6d645f3012eca70fca42dfd114bf326f5b8620fe7333da61cd1a5/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/79cc79c759e556ef03e94ee0330cf0498fec3522ba23278eb05ec67d2bf9769e/contract';
import startContract from '../../snapshots/79cc79c759e556ef03e94ee0330cf0498fec3522ba23278eb05ec67d2bf9769e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'larp_alias_redirect',
        columns: [
          col('alias', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('created_at', 'timestamptz', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('larp_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['alias'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'larp_alias_redirect',
        index: 'larp_alias_redirect_larp_id_idx_6818caa7',
        columns: ['larp_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'larp_alias_redirect',
        foreignKey: {
          name: 'larp_alias_redirect_larp_id_fkey',
          columns: ['larp_id'],
          references: { schema: 'public', table: 'larp', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
