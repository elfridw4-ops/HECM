export interface StampSpec {
  id: number;
  start: number;
  end: number;
  startAngle: number;
  endAngle: number;
  color: string;
}

export const STAMP_SPECS: StampSpec[] = [
  { id: 0, start: 0.2, end: 0.32, startAngle: 6, endAngle: -7, color: '#00743A' },
  { id: 1, start: 0.38, end: 0.5, startAngle: 6, endAngle: 5, color: '#B5121B' },
  { id: 2, start: 0.56, end: 0.68, startAngle: 6, endAngle: -4, color: '#00743A' },
  { id: 3, start: 0.74, end: 0.86, startAngle: 6, endAngle: 8, color: '#B5121B' },
];

export function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/** Cubic ease-out: 1 - (1 - t)^3 */
export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

/** Window normalized progress [0..1] */
export function windowProgress(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp01((p - start) / (end - start));
}

/** Frame-rate independent exponential smoothing: sp += (p - sp) * (1 - 0.86^(dt/16.7)) */
export function smoothProgress(current: number, target: number, dtMs: number): number {
  const safeDt = Math.max(0, Math.min(dtMs, 250));
  const factor = 1 - Math.pow(0.86, safeDt / 16.7);
  return current + (target - current) * factor;
}

/** Stamp opacity per spec: min(1, 4 * windowProgress) */
export function computeStampOpacity(p: number, start: number, end: number): number {
  const w = windowProgress(p, start, end);
  return Math.min(1, 4 * w);
}

/** Stamp transform state */
export function computeStampTransform(p: number, spec: StampSpec): {
  opacity: number;
  scale: number;
  rotateDeg: number;
  visible: boolean;
} {
  const w = windowProgress(p, spec.start, spec.end);
  const eased = easeOutCubic(w);
  const opacity = computeStampOpacity(p, spec.start, spec.end);
  const scale = 1.25 - 0.25 * eased;
  const rotateDeg = spec.startAngle + (spec.endAngle - spec.startAngle) * eased;
  return {
    opacity,
    scale,
    rotateDeg,
    visible: opacity > 0.001,
  };
}

/** Notebook entrance + 3px impact bounce per stamp */
export function computeNotebookMotion(p: number): {
  opacity: number;
  translateY: number;
  rotateDeg: number;
} {
  const enterW = windowProgress(p, 0.06, 0.18);
  const enterEased = easeOutCubic(enterW);
  let translateY = 40 * (1 - enterEased);
  const rotateDeg = 2 * (1 - enterEased);

  // Impact bounce for each stamp: [start + 0.04, start + 0.09], peak 3px
  for (const spec of STAMP_SPECS) {
    const bounceW = windowProgress(p, spec.start + 0.04, spec.start + 0.09);
    if (bounceW > 0 && bounceW < 1) {
      translateY += Math.sin(bounceW * Math.PI) * 3;
    }
  }

  return {
    opacity: enterEased,
    translateY,
    rotateDeg,
  };
}

/** Final HECM seal transform (0.86 -> 0.96, scale 1.3 -> 1) */
export function computeFinalSealMotion(p: number): {
  opacity: number;
  scale: number;
  visible: boolean;
} {
  const w = windowProgress(p, 0.86, 0.96);
  const eased = easeOutCubic(w);
  return {
    opacity: eased,
    scale: 1.3 - 0.3 * eased,
    visible: eased > 0.001,
  };
}

/** Step activation index (-1 if none active yet, 0..3 for stamps 1..4) */
export function computeActiveStepIndex(p: number): number {
  let active = -1;
  for (let i = 0; i < STAMP_SPECS.length; i++) {
    if (p >= STAMP_SPECS[i].start + 0.02) {
      active = i;
    }
  }
  return active;
}

/** Deterministic seeded PRNG mulberry32 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 2D value noise with smoothstep interpolation */
export function createValueNoise2D(seed: number, gridCells: number): (u: number, v: number) => number {
  const rng = mulberry32(seed);
  const stride = gridCells + 1;
  const grid = new Float32Array(stride * stride);
  for (let i = 0; i < grid.length; i++) {
    grid[i] = rng();
  }

  return (u: number, v: number): number => {
    const gx = clamp01(u) * gridCells;
    const gy = clamp01(v) * gridCells;
    const x0 = Math.min(gridCells - 1, Math.floor(gx));
    const y0 = Math.min(gridCells - 1, Math.floor(gy));
    const fx = gx - x0;
    const fy = gy - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);

    const n00 = grid[y0 * stride + x0];
    const n10 = grid[y0 * stride + x0 + 1];
    const n01 = grid[(y0 + 1) * stride + x0];
    const n11 = grid[(y0 + 1) * stride + x0 + 1];

    const nx0 = n00 + (n10 - n00) * sx;
    const nx1 = n01 + (n11 - n01) * sx;
    return nx0 + (nx1 - nx0) * sy;
  };
}
