import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STAMP_SPECS,
  computeActiveStepIndex,
  computeFinalSealMotion,
  computeNotebookMotion,
  computeStampOpacity,
  computeStampTransform,
  createValueNoise2D,
  mulberry32,
  smoothProgress,
} from './passportTimeline';

test('mulberry32(1999) is deterministic and bounded [0, 1)', () => {
  const r1 = mulberry32(1999);
  const r2 = mulberry32(1999);
  for (let i = 0; i < 10; i++) {
    const a = r1();
    const b = r2();
    assert.equal(a, b);
    assert.ok(a >= 0 && a < 1);
  }
});

test('createValueNoise2D produces smooth deterministic values in [0, 1]', () => {
  const n1 = createValueNoise2D(1999, 6);
  const n2 = createValueNoise2D(1999, 6);
  assert.equal(n1(0.37, 0.61), n2(0.37, 0.61));
  const v = n1(0.5, 0.5);
  assert.ok(v >= 0 && v <= 1);
});

test('stamp opacity reaches 1 within first quarter of stamp window', () => {
  const s = STAMP_SPECS[0]; // 0.20 -> 0.32
  assert.equal(computeStampOpacity(0.2, s.start, s.end), 0);
  // At 25% of window (0.20 + 0.03 = 0.23), 4 * 0.25 = 1
  const quarter = s.start + (s.end - s.start) * 0.25;
  assert.ok(Math.abs(computeStampOpacity(quarter, s.start, s.end) - 1) < 1e-6);
  assert.equal(computeStampOpacity(0.32, s.start, s.end), 1);
});

test('stamp transform interpolates scale 1.25 -> 1 and angle start -> end', () => {
  const s = STAMP_SPECS[0]; // +6 -> -7
  const atStart = computeStampTransform(s.start, s);
  assert.equal(atStart.scale, 1.25);
  assert.equal(atStart.rotateDeg, 6);

  const atEnd = computeStampTransform(s.end, s);
  assert.equal(atEnd.scale, 1);
  assert.equal(atEnd.rotateDeg, -7);
  assert.equal(atEnd.visible, true);
});

test('stamp windows do not overlap across steps 1..4', () => {
  for (let i = 0; i < STAMP_SPECS.length - 1; i++) {
    assert.ok(STAMP_SPECS[i].end < STAMP_SPECS[i + 1].start);
  }
});

test('notebook motion enters on 0.06..0.18 and rebounds 3px on impact', () => {
  const before = computeNotebookMotion(0.05);
  assert.equal(before.opacity, 0);
  assert.equal(before.translateY, 40);

  const settled = computeNotebookMotion(0.18);
  assert.equal(settled.opacity, 1);
  assert.equal(settled.translateY, 0);
  assert.equal(settled.rotateDeg, 0);

  // Midpoint of first stamp impact bounce: 0.20 + 0.065 = 0.265
  const impact = computeNotebookMotion(0.265);
  assert.ok(impact.translateY > 2.5 && impact.translateY <= 3.01);
});

test('final seal and active step tracking behave accurately', () => {
  assert.equal(computeFinalSealMotion(0.85).visible, false);
  const sealEnd = computeFinalSealMotion(0.96);
  assert.equal(sealEnd.opacity, 1);
  assert.equal(sealEnd.scale, 1);

  assert.equal(computeActiveStepIndex(0.1), -1);
  assert.equal(computeActiveStepIndex(0.24), 0);
  assert.equal(computeActiveStepIndex(0.45), 1);
  assert.equal(computeActiveStepIndex(0.62), 2);
  assert.equal(computeActiveStepIndex(0.82), 3);
});

test('smoothProgress converges monotonically toward target', () => {
  let sp = 0;
  for (let i = 0; i < 60; i++) {
    sp = smoothProgress(sp, 1, 16.7);
  }
  assert.ok(sp > 0.99 && sp <= 1);
});
