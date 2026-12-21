import test from 'node:test';
import assert from 'node:assert/strict';
import { FORMATIONS_CATALOG } from '../data/formationsCatalog';
import {
  ALL_FORMATIONS_CYCLE,
  ALL_FORMATIONS_DOMAIN,
  buildFormationsUrl,
  filterFormationsCatalog,
  getAdjacentFormations,
  getFormationCycles,
  getFormationDomains,
  searchFormationsCatalog,
} from './formationsRouter';
import { parseAppRoute } from './newsRouter';

test('FORMATIONS_CATALOG includes all 13 verified Licences, 7 Masters, and 2 special tracks', () => {
  const licences = FORMATIONS_CATALOG.filter((f) => f.cycle === 'Licence (BAC+3)');
  const masters = FORMATIONS_CATALOG.filter((f) => f.cycle === 'Master (BAC+5)');
  const mobility = FORMATIONS_CATALOG.filter((f) => f.cycle === 'Mobilité & E-learning');

  assert.equal(licences.length, 13);
  assert.equal(masters.length, 7);
  assert.equal(mobility.length, 2);
  assert.equal(FORMATIONS_CATALOG.length, 22);

  // Verify unique slugs across full catalog
  const slugSet = new Set(FORMATIONS_CATALOG.map((f) => f.slug));
  assert.equal(slugSet.size, FORMATIONS_CATALOG.length);
});

test('parseAppRoute resolves /formations index filters and /formations/<slug> details', () => {
  assert.deepEqual(parseAppRoute('/formations'), {
    view: 'formations-index',
    cycle: ALL_FORMATIONS_CYCLE,
    domain: ALL_FORMATIONS_DOMAIN,
  });

  assert.deepEqual(
    parseAppRoute(
      '/formations/',
      '?cycle=Master%20(BAC%2B5)&domaine=Gestion%20%26%20Finance'
    ),
    {
      view: 'formations-index',
      cycle: 'Master (BAC+5)',
      domain: 'Gestion & Finance',
    }
  );

  assert.deepEqual(parseAppRoute('/formations/licence-fca/'), {
    view: 'formations-detail',
    slug: 'licence-fca',
  });
});

test('buildFormationsUrl builds canonical URLs cleanly', () => {
  assert.equal(buildFormationsUrl(), '/formations');
  assert.equal(
    buildFormationsUrl(undefined, ALL_FORMATIONS_CYCLE, ALL_FORMATIONS_DOMAIN),
    '/formations'
  );
  assert.equal(
    buildFormationsUrl(undefined, 'Licence (BAC+3)'),
    '/formations?cycle=Licence+%28BAC%2B3%29'
  );
  assert.equal(
    buildFormationsUrl('licence-fca'),
    '/formations/licence-fca'
  );
});

test('cycle and domain extraction + filtering work reliably', () => {
  const cycles = getFormationCycles(FORMATIONS_CATALOG);
  assert.deepEqual(cycles, [
    ALL_FORMATIONS_CYCLE,
    'Licence (BAC+3)',
    'Master (BAC+5)',
    'Mobilité & E-learning',
  ]);

  const domains = getFormationDomains(FORMATIONS_CATALOG);
  assert.ok(domains.includes(ALL_FORMATIONS_DOMAIN));
  assert.ok(domains.includes('Gestion & Finance'));
  assert.ok(domains.includes('Sciences & Technologies'));

  assert.equal(
    filterFormationsCatalog(FORMATIONS_CATALOG, 'Licence (BAC+3)', 'Sciences & Technologies')
      .length,
    4
  );
  assert.equal(
    filterFormationsCatalog(FORMATIONS_CATALOG, 'Master (BAC+5)', ALL_FORMATIONS_DOMAIN)
      .length,
    7
  );
});

test('getAdjacentFormations returns valid prev/next and 3 same-domain-prioritized related tracks', () => {
  const first = getAdjacentFormations(FORMATIONS_CATALOG, FORMATIONS_CATALOG[0].slug);
  assert.equal(first.previous, null);
  assert.equal(first.next?.slug, FORMATIONS_CATALOG[1].slug);
  assert.equal(first.related.length, 3);
  assert.equal(first.related[0].domain, FORMATIONS_CATALOG[0].domain);

  const last = getAdjacentFormations(
    FORMATIONS_CATALOG,
    FORMATIONS_CATALOG[FORMATIONS_CATALOG.length - 1].slug
  );
  assert.equal(last.next, null);
  assert.equal(last.previous?.slug, FORMATIONS_CATALOG[FORMATIONS_CATALOG.length - 2].slug);

  const unknown = getAdjacentFormations(FORMATIONS_CATALOG, 'inexistant');
  assert.equal(unknown.previous, null);
  assert.equal(unknown.next, null);
  assert.equal(unknown.related.length, 3);
});

test('searchFormationsCatalog matches codes, titles, and unaccented queries', () => {
  const byCode = searchFormationsCatalog(
    FORMATIONS_CATALOG,
    ALL_FORMATIONS_CYCLE,
    ALL_FORMATIONS_DOMAIN,
    'fca'
  );
  assert.ok(byCode.some((t) => t.slug === 'licence-fca'));

  const byAccentFree = searchFormationsCatalog(
    FORMATIONS_CATALOG,
    ALL_FORMATIONS_CYCLE,
    ALL_FORMATIONS_DOMAIN,
    'mobilite'
  );
  assert.ok(byAccentFree.some((t) => t.slug === 'mobilite-shandong-1-2-1'));

  const byCycleAndQuery = searchFormationsCatalog(
    FORMATIONS_CATALOG,
    'Master (BAC+5)',
    ALL_FORMATIONS_DOMAIN,
    'audit'
  );
  assert.ok(byCycleAndQuery.length >= 1);
  assert.ok(byCycleAndQuery.every((t) => t.cycle === 'Master (BAC+5)'));

  const noMatch = searchFormationsCatalog(
    FORMATIONS_CATALOG,
    ALL_FORMATIONS_CYCLE,
    ALL_FORMATIONS_DOMAIN,
    'zzzzinexistant'
  );
  assert.equal(noMatch.length, 0);
});

test('getVerifiedTrackEnrichment covers all 22 tracks with verified fields and valid bridge slugs', async () => {
  const { getVerifiedTrackEnrichment } = await import('../data/formationVerificationAddenda');
  const validSlugs = new Set(FORMATIONS_CATALOG.map((t) => t.slug));

  for (const track of FORMATIONS_CATALOG) {
    const data = getVerifiedTrackEnrichment(track);
    assert.ok(data.paymentSchedule.length > 20, `${track.slug} paymentSchedule`);
    assert.ok(data.studentPortalNote.length > 20, `${track.slug} studentPortalNote`);
    assert.ok(data.stageSummary.length > 20, `${track.slug} stageSummary`);
    assert.ok(data.defenseSummary.length > 20, `${track.slug} defenseSummary`);
    assert.ok(data.bridgesNote.length > 20, `${track.slug} bridgesNote`);
    assert.ok(
      data.semesterOrganization.headline.length > 10,
      `${track.slug} semesterOrganization.headline`
    );
    assert.ok(
      data.semesterOrganization.summary.length > 30,
      `${track.slug} semesterOrganization.summary`
    );
    assert.ok(
      data.semesterOrganization.creditSummary.length > 10,
      `${track.slug} semesterOrganization.creditSummary`
    );
    if (track.cycle === 'Licence (BAC+3)') {
      assert.equal(
        data.semesterOrganization.years.length,
        3,
        `${track.slug} should list 3 Licence years (L1–L3)`
      );
    } else if (track.cycle === 'Master (BAC+5)') {
      assert.equal(
        data.semesterOrganization.years.length,
        2,
        `${track.slug} should list 2 Master years (M1–M2)`
      );
    } else {
      assert.ok(data.semesterOrganization.years.length >= 2);
    }
    for (const targetSlug of data.nextTrackSlugs) {
      assert.ok(
        validSlugs.has(targetSlug),
        `${track.slug} has invalid bridge slug ${targetSlug}`
      );
    }
  }
});

