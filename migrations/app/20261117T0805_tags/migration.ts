#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/89979af47dbd7bae2a2759127c2553e9340dae246628b7fbfb85e65d0b225d8e/contract';
import startContract from '../../snapshots/89979af47dbd7bae2a2759127c2553e9340dae246628b7fbfb85e65d0b225d8e/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/7628e90b79be78bd3192eeee2604ed7eaa262940cfb5701a724ded3f101d1573/contract';
import endContract from '../../snapshots/7628e90b79be78bd3192eeee2604ed7eaa262940cfb5701a724ded3f101d1573/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'larp_tag',
        columns: [
          col('larp_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('tag_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['larp_id', 'tag_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'tag',
        columns: [
          col('description_en', 'text', {
            notNull: true,
            default: lit(''),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('description_fi', 'text', {
            notNull: true,
            default: lit(''),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'uuid', {
            notNull: true,
            default: fn(sql`uuidv7()`),
            codecRef: { codecId: 'pg/uuid@1' },
          }),
          col('name_en', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name_fi', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('slug', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumn({
        schema: 'public',
        table: 'moderation_request',
        column: col('add_tags', 'jsonb', {
          notNull: true,
          default: fn(sql`'[]'::jsonb`),
          codecRef: { codecId: 'pg/jsonb@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'moderation_request',
        column: col('remove_tags', 'jsonb', {
          notNull: true,
          default: fn(sql`'[]'::jsonb`),
          codecRef: { codecId: 'pg/jsonb@1' },
        }),
      }),
      this.addUnique({
        schema: 'public',
        table: 'tag',
        constraint: 'tag_slug_key',
        columns: ['slug'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'larp_tag',
        index: 'larp_tag_tag_id_idx_94b47830',
        columns: ['tag_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'larp_tag',
        foreignKey: {
          name: 'larp_tag_larp_id_fkey',
          columns: ['larp_id'],
          references: { schema: 'public', table: 'larp', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'larp_tag',
        foreignKey: {
          name: 'larp_tag_tag_id_fkey',
          columns: ['tag_id'],
          references: { schema: 'public', table: 'tag', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
