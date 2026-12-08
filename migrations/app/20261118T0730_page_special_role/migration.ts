#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/9f14d3ec105c0025b9f75078fb0a6ac61bca6b1973cbf2310e955d61d583f580/contract';
import endContract from '../../snapshots/9f14d3ec105c0025b9f75078fb0a6ac61bca6b1973cbf2310e955d61d583f580/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/6ab7c758e26f40f772c47291968b14c5928ece31f7e9fe8064a56ebd103cb3e9/contract';
import startContract from '../../snapshots/6ab7c758e26f40f772c47291968b14c5928ece31f7e9fe8064a56ebd103cb3e9/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createNativeEnumType({
        schema: 'public',
        typeName: 'PageSpecialRole',
        members: ['DISCORD'],
      }),
      this.addColumn({
        schema: 'public',
        table: 'page',
        column: col('special_role', '"PageSpecialRole"', {
          codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'PageSpecialRole' } },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
