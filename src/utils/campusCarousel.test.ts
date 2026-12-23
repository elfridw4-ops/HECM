import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterCampusesByZone,
  formatCarouselCounter,
  getCampusZone,
  normalizeCarouselIndex,
  stepCarouselIndex,
} from './campusCarousel';

test('normalizeCarouselIndex wraps negative and overflowing indices cleanly', () => {
  assert.equal(normalizeCarouselIndex(0, 10), 0);
  assert.equal(normalizeCarouselIndex(10, 10), 0);
  assert.equal(normalizeCarouselIndex(12, 10), 2);
  assert.equal(normalizeCarouselIndex(-1, 10), 9);
  assert.equal(normalizeCarouselIndex(-11, 10), 9);
  assert.equal(normalizeCarouselIndex(3, 0), 0);
});

test('stepCarouselIndex advances forward and backward reliably', () => {
  assert.equal(stepCarouselIndex(0, 1, 10), 1);
  assert.equal(stepCarouselIndex(9, 1, 10), 0);
  assert.equal(stepCarouselIndex(0, -1, 10), 9);
});

test('formatCarouselCounter renders two-digit institutional counters', () => {
  assert.equal(formatCarouselCounter(0, 10), '01 / 10');
  assert.equal(formatCarouselCounter(9, 10), '10 / 10');
  assert.equal(formatCarouselCounter(-1, 10), '10 / 10');
  assert.equal(formatCarouselCounter(0, 0), '00 / 00');
});

test('zone classification and filtering group all 10 Benin campuses accurately', () => {
  const sample = [
    { id: 'jericho' },
    { id: 'akpakpa' },
    { id: 'abomey-calavi' },
    { id: 'atrokpocodji' },
    { id: 'porto-novo' },
    { id: 'bohicon' },
    { id: 'aplahoue' },
    { id: 'parakou' },
    { id: 'natitingou' },
    { id: 'kandi' },
  ];
  assert.equal(getCampusZone('jericho'), 'Sud');
  assert.equal(getCampusZone('bohicon'), 'Centre');
  assert.equal(getCampusZone('parakou'), 'Nord');
  assert.equal(filterCampusesByZone(sample, 'Tous').length, 10);
  assert.equal(filterCampusesByZone(sample, 'Sud').length, 5);
  assert.equal(filterCampusesByZone(sample, 'Centre').length, 2);
  assert.equal(filterCampusesByZone(sample, 'Nord').length, 3);
});

test('CAMPUSES_BENIN reflects official brochure phones & headquarters details including Azovè', async () => {
  const { CAMPUSES_BENIN } = await import('../i18n/content');
  assert.equal(CAMPUSES_BENIN.length, 10);

  const azove = CAMPUSES_BENIN.find((c) => c.id === 'aplahoue');
  assert.ok(azove);
  assert.match(azove.name, /Azovè/);
  assert.match(azove.address, /Azovè/);
  assert.match(azove.address, /Couffo/);
  assert.match(azove.statusNote, /2024/);
  assert.ok(azove.phone?.includes('+229 01 63 63 05 42'));

  const calavi = CAMPUSES_BENIN.find((c) => c.id === 'abomey-calavi');
  assert.ok(calavi);
  assert.ok(calavi.phone?.includes('+229 01 63 63 05 49'));
  assert.ok(calavi.phone?.includes('+229 01 95 15 77 07'));

  const jericho = CAMPUSES_BENIN.find((c) => c.id === 'jericho');
  assert.ok(jericho);
  assert.match(jericho.address, /Vons ORCA Deco Jéricho/);
});
