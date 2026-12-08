#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/89979af47dbd7bae2a2759127c2553e9340dae246628b7fbfb85e65d0b225d8e/contract';
import endContract from '../../snapshots/89979af47dbd7bae2a2759127c2553e9340dae246628b7fbfb85e65d0b225d8e/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/16c4fce6a47e939a22b228303dc0a770b642ed9362e227302edc250ee1d8084d/contract';
import startContract from '../../snapshots/16c4fce6a47e939a22b228303dc0a770b642ed9362e227302edc250ee1d8084d/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createIndex({
        schema: 'public',
        table: 'larp',
        index: 'larp_folded_name_search_38e4386b',
        expression: sql`to_tsvector('simple', replace(replace(replace(replace(translate(lower("name"), 'àáâãāăąçćĉčďđðèéêëēĕėęěĝğġģìíîïĩīĭįıĺļľłñńņňòóôõōŏőøŕŗřśŝşšţťùúûüũūŭůűųýÿźżž', 'aaaaaaaccccdddeeeeeeeeeggggiiiiiiiiillllnnnnoooooooorrrssssttuuuuuuuuuuyyzzz'), 'æ', 'ae'), 'œ', 'oe'), 'ß', 'ss'), 'þ', 'th'))`,
        extras: { type: 'gin' },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
