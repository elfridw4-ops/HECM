import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getHolidayCopy,
  getNewYearCountdown,
  isHolidaySeasonActive,
  loadHolidayPreferences,
  saveHolidayPreferences,
} from './holidaySeason';

test('isHolidaySeasonActive stays active Dec 10 to Jan 3 and disables automatically on Jan 4', () => {
  assert.equal(isHolidaySeasonActive(new Date(2026, 11, 9)), false);
  assert.equal(isHolidaySeasonActive(new Date(2026, 11, 10)), true);
  assert.equal(isHolidaySeasonActive(new Date(2026, 11, 25)), true);
  assert.equal(isHolidaySeasonActive(new Date(2026, 11, 31)), true);
  assert.equal(isHolidaySeasonActive(new Date(2027, 0, 1)), true);
  assert.equal(isHolidaySeasonActive(new Date(2027, 0, 3, 23, 59, 59)), true);
  assert.equal(isHolidaySeasonActive(new Date(2027, 0, 4, 0, 0, 0)), false);
  assert.equal(isHolidaySeasonActive(new Date(2027, 0, 10)), false);
  assert.equal(isHolidaySeasonActive(new Date(2026, 6, 15)), false);
});

test('getHolidayCopy switches seamlessly between December and January', () => {
  const decCopy = getHolidayCopy(new Date(2026, 11, 27));
  assert.equal(decCopy.targetYear, 2027);
  assert.match(decCopy.headline, /Noël/);
  assert.match(decCopy.headline, /2027/);
  assert.equal(decCopy.celebrationButtonLabel, 'Feux 2027');
  assert.equal(decCopy.cardButtonLabel, 'Carte de vœux');

  const janCopy = getHolidayCopy(new Date(2027, 0, 2));
  assert.equal(janCopy.targetYear, 2027);
  assert.match(janCopy.kicker, /Nouvel An 2027/);
  assert.match(janCopy.headline, /2027/);
});

test('getNewYearCountdown computes accurate remaining time and celebrates in January', () => {
  const nyEve = getNewYearCountdown(new Date(2026, 11, 31, 22, 30, 15));
  assert.equal(nyEve.targetYear, 2027);
  assert.equal(nyEve.isNewYearReached, false);
  assert.equal(nyEve.days, 0);
  assert.equal(nyEve.hours, 1);
  assert.equal(nyEve.minutes, 29);
  assert.equal(nyEve.seconds, 45);

  const dec27 = getNewYearCountdown(new Date(2026, 11, 27, 12, 0, 0));
  assert.equal(dec27.days, 4);
  assert.equal(dec27.hours, 12);

  const jan1 = getNewYearCountdown(new Date(2027, 0, 1, 9, 0, 0));
  assert.equal(jan1.targetYear, 2027);
  assert.equal(jan1.isNewYearReached, true);
  assert.equal(jan1.days, 0);
});

test('loadHolidayPreferences and saveHolidayPreferences persist safely', () => {
  const mem = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => mem.get(key) ?? null,
    setItem: (key: string, val: string) => {
      mem.set(key, val);
    },
  };

  assert.deepEqual(loadHolidayPreferences(mockStorage), {
    animationsEnabled: true,
    bannerDismissed: false,
  });

  saveHolidayPreferences(
    { animationsEnabled: false, bannerDismissed: true },
    mockStorage
  );

  assert.deepEqual(loadHolidayPreferences(mockStorage), {
    animationsEnabled: false,
    bannerDismissed: true,
  });

  const corruptedStorage = {
    getItem: () => '{invalid-json',
  };
  assert.deepEqual(loadHolidayPreferences(corruptedStorage), {
    animationsEnabled: true,
    bannerDismissed: false,
  });
});
