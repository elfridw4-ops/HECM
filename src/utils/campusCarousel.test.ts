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
