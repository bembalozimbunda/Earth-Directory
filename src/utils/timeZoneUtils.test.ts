import assert from 'node:assert/strict';
import test from 'node:test';
import { getNationLocalTime } from './timeZoneUtils';

test('IANA region clock uses the requested regional time', () => {
  const result = getNationLocalTime('Africa/Lusaka', new Date('2026-01-15T12:00:00.000Z'));
  assert.equal(result.timeFormatted, '14:00');
  assert.equal(result.utcOffsetFormatted, 'UTC+02:00');
});

test('IANA region clock observes daylight-saving changes', () => {
  const winter = getNationLocalTime('America/New_York', new Date('2026-01-15T12:00:00.000Z'));
  const summer = getNationLocalTime('America/New_York', new Date('2026-07-15T12:00:00.000Z'));
  assert.equal(winter.timeFormatted, '07:00');
  assert.equal(winter.utcOffsetFormatted, 'UTC-05:00');
  assert.equal(summer.timeFormatted, '08:00');
  assert.equal(summer.utcOffsetFormatted, 'UTC-04:00');
});
