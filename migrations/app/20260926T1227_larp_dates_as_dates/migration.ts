#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/3c2967fdcd059dcac770774dfc8a15d06677f5dca2a48e6689013894edb7dbfb/contract';
import startContract from '../../snapshots/3c2967fdcd059dcac770774dfc8a15d06677f5dca2a48e6689013894edb7dbfb/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/4081ff91a002f4427a7437f4c523ae1b696bead95fee64d2044fef389058f5b5/contract';
import endContract from '../../snapshots/4081ff91a002f4427a7437f4c523ae1b696bead95fee64d2044fef389058f5b5/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  // The instants were chosen as Helsinki wall-clock times of the intended day, so the day is
  // taken in that zone.
  override get operations() {
    return [
      this.alterColumnType({
        schema: 'public',
        table: 'larp',
        column: 'ends_at',
        options: {
          qualifiedTargetType: 'date',
          formatTypeExpected: 'date',
          rawTargetTypeForLabel: 'date',
          using: '("ends_at" at time zone \'Europe/Helsinki\')::date',
        },
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'larp',
        column: 'signup_ends_at',
        options: {
          qualifiedTargetType: 'date',
          formatTypeExpected: 'date',
          rawTargetTypeForLabel: 'date',
          using: '("signup_ends_at" at time zone \'Europe/Helsinki\')::date',
        },
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'larp',
        column: 'signup_starts_at',
        options: {
          qualifiedTargetType: 'date',
          formatTypeExpected: 'date',
          rawTargetTypeForLabel: 'date',
          using: '("signup_starts_at" at time zone \'Europe/Helsinki\')::date',
        },
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'larp',
        column: 'starts_at',
        options: {
          qualifiedTargetType: 'date',
          formatTypeExpected: 'date',
          rawTargetTypeForLabel: 'date',
          using: '("starts_at" at time zone \'Europe/Helsinki\')::date',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
