import assert from 'node:assert/strict';
import test from 'node:test';
import {
  afternoon,
  evening,
  sample,
  point,
  lastHour,
  chartPath,
} from '../lib/sky.ts';

test('the appearance switch moves between real hours of the sample day', () => {
  assert.equal(sample(afternoon).night, false);
  assert.equal(sample(evening).night, true);
  assert.equal(sample(0).time, '6 AM');
  assert.equal(sample(6).time, '12 PM');
  assert.equal(sample(lastHour).time, '12 AM');
});

test('each selectable hour lines up with the plotted value', () => {
  const curve = chartPath().split(' C');
  assert.equal(curve.length, lastHour + 1);
  assert.equal(point(0).x, 0);
  assert.equal(point(lastHour).x, 100);
  for (const [hour, segment] of curve.entries()) {
    const { x, y } = point(hour);
    assert.ok(segment.endsWith(x + ',' + y));
    assert.ok(y >= 0 && y <= 100);
    assert.ok(Number.isFinite(sample(hour).temperature));
  }
});
