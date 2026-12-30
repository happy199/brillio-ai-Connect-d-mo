import assert from 'node:assert/strict';
import test from 'node:test';
import { searchCareers } from './careers.mjs';

test('lists every career with no arguments', () => {
  assert.equal(searchCareers().careers.length, 8);
});

test('filters by interest and study length', () => {
  const found = searchCareers({ interest: 'technology', maxStudyYears: 3 }).careers;
  assert.deepEqual(found.map((c) => c.title), ['Software Developer', 'Data Analyst']);
});
