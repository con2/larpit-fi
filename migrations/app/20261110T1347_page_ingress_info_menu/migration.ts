#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/3139f059acf0683bf7b9a765045f5d5b8c17e590062cb48eea5923d3925fa7c2/contract';
import startContract from '../../snapshots/3139f059acf0683bf7b9a765045f5d5b8c17e590062cb48eea5923d3925fa7c2/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/efaaef66279a37eff94e8ee29499fa24c016072356595802689c37ea464c27c4/contract';
import endContract from '../../snapshots/efaaef66279a37eff94e8ee29499fa24c016072356595802689c37ea464c27c4/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit, rawSql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'page',
        column: col('ingress', 'text', {
          notNull: true,
          default: lit(''),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'page',
        column: col('menu_position', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      rawSql({
        id: 'data.page.front_page_ingress',
        label: 'Move the front page text from content to ingress',
        operationClass: 'data',
        target: { id: 'postgres', details: { schema: 'public', objectType: 'table', name: 'page' } },
        precheck: [],
        execute: [
          {
            description: 'move front page content to ingress',
            sql: "update public.page set ingress = content, content = '' where slug = 'front-page' and content <> ''",
          },
        ],
        postcheck: [
          {
            description: 'verify no front page keeps text in content',
            sql: "select not exists (select 1 from public.page where slug = 'front-page' and content <> '') as result",
          },
        ],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
