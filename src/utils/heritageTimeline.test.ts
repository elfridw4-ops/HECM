import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMIC_GOVERNANCE,
  FOUNDER_PROFILE,
  HERITAGE_EPOCHS,
  HERITAGE_MILESTONES,
} from '../data/heritage';
import {
  buildSerpentinePathD,
  computeActiveMilestoneIndex,
  computeAnchorProgressRatios,
  computeScrollProgress,
  countMilestonesByEpoch,
  filterHeritageMilestones,
  getMilestoneSide,
  isMilestoneReached,
  resolveActiveAndReachedFromRatios,
} from './heritageTimeline';

describe('heritageTimeline & verified heritage data', () => {
  it('returns all milestones in chronological order when filter is toutes', () => {
    const all = filterHeritageMilestones(HERITAGE_MILESTONES, 'toutes');
    assert.equal(all.length, HERITAGE_MILESTONES.length);
    const years = all.map((m) => Number.parseInt(m.year, 10));
    for (let i = 1; i < years.length; i += 1) {
      assert.ok(years[i] >= years[i - 1], `Expected ${years[i]} >= ${years[i - 1]}`);
    }
  });

  it('filters accurately by each theme epoch', () => {
    const counts = countMilestonesByEpoch(HERITAGE_MILESTONES);
    assert.equal(counts.toutes, HERITAGE_MILESTONES.length);
    assert.equal(
      counts.fondation + counts.gouvernance + counts.certifications,
      HERITAGE_MILESTONES.length
    );

    for (const epoch of HERITAGE_EPOCHS) {
      const subset = filterHeritageMilestones(HERITAGE_MILESTONES, epoch.id);
      assert.equal(subset.length, counts[epoch.id]);
      if (epoch.id !== 'toutes') {
        assert.ok(subset.length > 0);
        assert.ok(subset.every((item) => item.epoch === epoch.id));
      }
    }
  });

  it('preserves verified historical facts for Aké Natondé and Maxime Da Cruz', () => {
    assert.ok(FOUNDER_PROFILE.name.includes('Aké Natondé'));
    assert.equal(FOUNDER_PROFILE.academicPath[0].year, '1988');
    assert.equal(FOUNDER_PROFILE.academicPath[2].year, '2002');
    assert.ok(
      FOUNDER_PROFILE.careerBeforeHecm.some((c) => c.institution.includes('Fruitex'))
    );
    assert.ok(
      FOUNDER_PROFILE.careerBeforeHecm.some((c) => c.institution.includes('PIGIER'))
    );
    assert.ok(ACADEMIC_GOVERNANCE.director.name.includes('Maxime Da Cruz'));
    assert.ok(ACADEMIC_GOVERNANCE.director.appointed.includes('31 juillet 2026'));
  });

  it('alternates milestone sides and computes bounded scroll progress', () => {
    assert.equal(getMilestoneSide(0), 'left');
    assert.equal(getMilestoneSide(1), 'right');
    assert.equal(getMilestoneSide(2), 'left');

    assert.equal(computeScrollProgress(900, 1000, 900, 0.5), 0);
    assert.equal(computeScrollProgress(-600, 1000, 900, 0.5), 1);
    assert.ok(Math.abs(computeScrollProgress(-50, 1000, 900, 0.5) - 0.5) < 0.001);
    assert.equal(computeScrollProgress(0, 0, 900), 0);
  });

  it('computes active milestone index and reached state accurately', () => {
    assert.equal(computeActiveMilestoneIndex(0, 8), 0);
    assert.equal(computeActiveMilestoneIndex(0.5, 8), 4);
    assert.equal(computeActiveMilestoneIndex(1, 8), 7);
    assert.equal(isMilestoneReached(0, 0, 8), true);
    assert.equal(isMilestoneReached(4, 0.1, 8), false);
    assert.equal(isMilestoneReached(4, 0.55, 8), true);
  });

  it('builds a continuous serpentine cubic bezier path with monotonic vertical handles', () => {
    assert.equal(buildSerpentinePathD([]), '');

    const anchors = [
      { topX: 290, topY: 0, bottomX: 290, bottomY: 220, side: 'left' as const },
      { topX: 1030, topY: 364, bottomX: 1030, bottomY: 584, side: 'right' as const },
      { topX: 290, topY: 728, bottomX: 290, bottomY: 948, side: 'left' as const },
    ];
    const d = buildSerpentinePathD(anchors);

    assert.ok(d.startsWith('M 290.0 0.0'));
    assert.equal((d.match(/ C /g) ?? []).length, 2);
    assert.ok(d.includes('1030.0 364.0'));
    assert.ok(d.includes('L 290.0 948.0'));

    const cubicMatches = [...d.matchAll(/C ([\d.]+) ([\d.]+), ([\d.]+) ([\d.]+), ([\d.]+) ([\d.]+)/g)];
    for (const m of cubicMatches) {
      const cp1Y = Number.parseFloat(m[2]);
      const cp2Y = Number.parseFloat(m[4]);
      assert.ok(cp1Y <= cp2Y, `Expected cp1Y (${cp1Y}) <= cp2Y (${cp2Y})`);
    }

    const ratios = computeAnchorProgressRatios(anchors);
    assert.equal(ratios.length, 3);
    assert.equal(ratios[0], 0);
    assert.ok(ratios[1] > 0 && ratios[1] < ratios[2]);
    assert.ok(ratios[2] < 1);

    assert.deepEqual(resolveActiveAndReachedFromRatios(ratios[1] - 0.05, ratios), {
      activeIndex: 0,
      reachedMaxIndex: 0,
    });
    assert.deepEqual(resolveActiveAndReachedFromRatios(ratios[1] + 0.02, ratios), {
      activeIndex: 1,
      reachedMaxIndex: 1,
    });
  });
});
