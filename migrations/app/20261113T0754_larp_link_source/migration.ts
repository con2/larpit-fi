#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/efaaef66279a37eff94e8ee29499fa24c016072356595802689c37ea464c27c4/contract';
import startContract from '../../snapshots/efaaef66279a37eff94e8ee29499fa24c016072356595802689c37ea464c27c4/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/af3380e2454f43ff4d25a25ce78ce58973ef42cc3f065ccd3d4987ab141d3c0b/contract';
import endContract from '../../snapshots/af3380e2454f43ff4d25a25ce78ce58973ef42cc3f065ccd3d4987ab141d3c0b/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addNativeEnumValue({ schema: 'public', typeName: 'LarpLinkType', value: 'SOURCE' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
