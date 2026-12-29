import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMIC_GOVERNANCE,
  FOUNDER_PROFILE,
  HERITAGE_EPOCHS,
  HERITAGE_MILESTONES,
} from '../data/heritage';
import {
  countMilestonesByEpoch,
  filterHeritageMilestones,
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
});
