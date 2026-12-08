#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/4081ff91a002f4427a7437f4c523ae1b696bead95fee64d2044fef389058f5b5/contract';
import startContract from '../../snapshots/4081ff91a002f4427a7437f4c523ae1b696bead95fee64d2044fef389058f5b5/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/4e3f77b91e1bc2d21927904e3973720319834d3e87ef4158f77e45dd6571b552/contract';
import endContract from '../../snapshots/4e3f77b91e1bc2d21927904e3973720319834d3e87ef4158f77e45dd6571b552/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setDefault({
        schema: 'public',
        table: 'larp',
        column: 'id',
        defaultSql: 'DEFAULT (uuidv7())',
      }),
      this.setDefault({
        schema: 'public',
        table: 'larp_link',
        column: 'id',
        defaultSql: 'DEFAULT (uuidv7())',
      }),
      this.setDefault({
        schema: 'public',
        table: 'moderation_request',
        column: 'id',
        defaultSql: 'DEFAULT (uuidv7())',
      }),
      this.setDefault({
        schema: 'public',
        table: 'unauthenticated_signup',
        column: 'id',
        defaultSql: 'DEFAULT (uuidv7())',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
