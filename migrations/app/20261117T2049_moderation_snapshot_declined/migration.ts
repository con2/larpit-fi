#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/6ab7c758e26f40f772c47291968b14c5928ece31f7e9fe8064a56ebd103cb3e9/contract';
import endContract from '../../snapshots/6ab7c758e26f40f772c47291968b14c5928ece31f7e9fe8064a56ebd103cb3e9/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/7628e90b79be78bd3192eeee2604ed7eaa262940cfb5701a724ded3f101d1573/contract';
import startContract from '../../snapshots/7628e90b79be78bd3192eeee2604ed7eaa262940cfb5701a724ded3f101d1573/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'moderation_request',
        column: col('declined', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'moderation_request',
        column: col('old_content', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
