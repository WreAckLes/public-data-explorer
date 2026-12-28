import test from 'node:test';
import assert from 'node:assert/strict';
import { filterDatasets } from '../src/catalogue.js';

const fixtures = [
  { id: 'housing', title: 'Housing affordability', description: 'Rent and income trends', topic: 'Housing', publisher: 'Civic Data Lab' },
  { id: 'air', title: 'Neighborhood air quality', description: 'Particulate readings', topic: 'Climate', publisher: 'Open Environment Group' },
  { id: 'transit', title: 'Public transit access', description: 'Stops by district', topic: 'Transport', publisher: 'Metro Research Office' },
];

test('returns every dataset when query and topic are unrestricted', () => {
  assert.deepEqual(filterDatasets(fixtures), fixtures);
});

test('searches titles, descriptions, publishers and topics case-insensitively', () => {
  assert.deepEqual(filterDatasets(fixtures, 'AFFORDABILITY').map((item) => item.id), ['housing']);
  assert.deepEqual(filterDatasets(fixtures, 'particulate').map((item) => item.id), ['air']);
  assert.deepEqual(filterDatasets(fixtures, 'civic data').map((item) => item.id), ['housing']);
  assert.deepEqual(filterDatasets(fixtures, 'transport').map((item) => item.id), ['transit']);
});

test('filters by topic', () => {
  assert.deepEqual(filterDatasets(fixtures, '', 'Climate').map((item) => item.id), ['air']);
});

test('combines topic and keyword filters', () => {
  assert.deepEqual(filterDatasets(fixtures, 'district', 'Transport').map((item) => item.id), ['transit']);
  assert.deepEqual(filterDatasets(fixtures, 'rent', 'Climate'), []);
});

test('trims surrounding whitespace and returns no matches for unknown terms', () => {
  assert.deepEqual(filterDatasets(fixtures, '  RENT  ').map((item) => item.id), ['housing']);
  assert.deepEqual(filterDatasets(fixtures, 'no-such-dataset'), []);
});
