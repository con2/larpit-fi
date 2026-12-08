#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/3139f059acf0683bf7b9a765045f5d5b8c17e590062cb48eea5923d3925fa7c2/contract';
import endContract from '../../snapshots/3139f059acf0683bf7b9a765045f5d5b8c17e590062cb48eea5923d3925fa7c2/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d70807e05cb6d645f3012eca70fca42dfd114bf326f5b8620fe7333da61cd1a5/contract';
import startContract from '../../snapshots/d70807e05cb6d645f3012eca70fca42dfd114bf326f5b8620fe7333da61cd1a5/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'header_image', column: 'text_treatment' }),
      this.dropNativeEnumType({ schema: 'public', typeName: 'HeaderTextTreatment' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
