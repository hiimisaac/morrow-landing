import assert from 'node:assert/strict';
import test from 'node:test';
import { releases } from '../lib/changelog.ts';

test('release links have unique versions and dates run newest first', () => {
  const versions = releases.map(({ version }) => version);
  assert.equal(new Set(versions).size, versions.length);
  for (const { version, date } of releases) {
    assert.match(version, /^\d+\.\d+\.\d+$/);
    assert.equal(new Date(date).toISOString().slice(0, 10), date);
  }
  const dates = releases.map(({ date }) => date);
  assert.deepEqual(dates, dates.toSorted().reverse());
});

test('public history starts with 1.0 and excludes previews from release dates', () => {
  const history = releases.filter(({ preview }) => !preview);
  for (const [version, date] of [
    ['1.0.0', '2026-09-18'],
    ['2.0.0', '2026-12-14'],
    ['2.0.1', '2026-12-15'],
  ]) {
    assert.equal(
      history.find((entry) => entry.version === version)?.date,
      date,
    );
  }
  assert.equal(history.at(-1).version, '1.0.0');
});
