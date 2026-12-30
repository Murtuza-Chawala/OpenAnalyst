import { expect, it } from 'vitest';

import { tableCsv } from './csv';

it('quotes headers, commas, double quotes and line breaks and leaves null empty', () => {
  expect(tableCsv(['city, state', 'note', 'cost'], [['Paris', 'a "quote"\nnext', null]]))
    .toBe('"city, state",note,cost\r\nParis,"a ""quote""\nnext",\r\n');
});

it('protects spreadsheet formulas in text, including column names, while keeping numbers numeric', () => {
  expect(tableCsv(['=name', 'a', 'b', 'c', 'd'], [['+1', '-5', '@user', '=1+2', -5]]))
    .toBe("'=name,a,b,c,d\r\n'+1,'-5,'@user,'=1+2,-5\r\n");
});

it('keeps rows past the table preview and includes headers for an empty table', () => {
  const rows = Array.from({ length: 51 }, (_, i) => [i + 1]);
  expect(tableCsv(['id'], rows).split('\r\n')).toEqual(['id', ...rows.map(([id]) => String(id)), '']);
  expect(tableCsv(['id'], [])).toBe('id\r\n');
});
