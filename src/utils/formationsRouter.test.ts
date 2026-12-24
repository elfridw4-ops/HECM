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

test('FORMATIONS_CATALOG includes all 25 verified Licences, 15 Masters, and 2 special tracks (42 total)', () => {
  const licences = FORMATIONS_CATALOG.filter((f) => f.cycle === 'Licence (BAC+3)');
  const masters = FORMATIONS_CATALOG.filter((f) => f.cycle === 'Master (BAC+5)');
  const mobility = FORMATIONS_CATALOG.filter((f) => f.cycle === 'Mobilité & E-learning');

  assert.equal(licences.length, 25);
  assert.equal(masters.length, 15);
  assert.equal(mobility.length, 2);
  assert.equal(FORMATIONS_CATALOG.length, 42);

  // Vérifie l’unicité des identifiants (slugs) sur tout le catalogue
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
  assert.ok(domains.includes('Droit, Économie & Gouvernance'));

  assert.equal(
    filterFormationsCatalog(FORMATIONS_CATALOG, 'Licence (BAC+3)', 'Sciences & Technologies')
      .length,
    10
  );
  assert.equal(
    filterFormationsCatalog(FORMATIONS_CATALOG, 'Master (BAC+5)', ALL_FORMATIONS_DOMAIN)
      .length,
    15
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

  const byCyber = searchFormationsCatalog(
    FORMATIONS_CATALOG,
    ALL_FORMATIONS_CYCLE,
    ALL_FORMATIONS_DOMAIN,
    'cybersecurité'
  );
  assert.ok(
    byCyber.some((t) => t.slug === 'licence-ssi'),
    'cybersecurité must return Sécurité des Systèmes Informatiques (SSI)'
  );

  const byBtp = searchFormationsCatalog(
    FORMATIONS_CATALOG,
    ALL_FORMATIONS_CYCLE,
    ALL_FORMATIONS_DOMAIN,
    'btp'
  );
  assert.ok(byBtp.some((t) => t.slug === 'licence-genie-civil'));

  const byMultiToken = searchFormationsCatalog(
    FORMATIONS_CATALOG,
    ALL_FORMATIONS_CYCLE,
    ALL_FORMATIONS_DOMAIN,
    'reseaux cyber'
  );
  assert.ok(byMultiToken.some((t) => t.slug === 'licence-ssi'));

  const noMatch = searchFormationsCatalog(
    FORMATIONS_CATALOG,
    ALL_FORMATIONS_CYCLE,
    ALL_FORMATIONS_DOMAIN,
    'zzzzinexistant'
  );
  assert.equal(noMatch.length, 0);
});

test('getVerifiedTrackEnrichment covers all 42 tracks with verified fields and valid bridge slugs', async () => {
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

test('all 25 Licence tracks present Baccalauréat series as indicative rather than exclusive barriers', () => {
  const licences = FORMATIONS_CATALOG.filter((f) => f.cycle === 'Licence (BAC+3)');
  assert.equal(licences.length, 25);

  for (const track of licences) {
    assert.ok(
      track.prerequisites.startsWith('Tout Baccalauréat'),
      `${track.slug} should start with "Tout Baccalauréat"`
    );
  }

  const ssi = licences.find((t) => t.slug === 'licence-ssi');
  assert.ok(ssi);
  assert.match(ssi.prerequisites, /littéraires/);
});

test('all 42 formation tracks have strictly unique, existing cover image files (> 10KB)', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');

  const imagePaths = FORMATIONS_CATALOG.map((t) => t.imageSrc);
  const uniqueImages = new Set(imagePaths);
  assert.equal(
    uniqueImages.size,
    FORMATIONS_CATALOG.length,
    'Every filière must have a distinct cover image without repetition'
  );

  for (const track of FORMATIONS_CATALOG) {
    assert.ok(track.imageSrc.startsWith('/assets/'), `${track.slug} imageSrc should be local /assets/`);
    const diskPath = path.join(process.cwd(), 'public', track.imageSrc);
    assert.ok(fs.existsSync(diskPath), `${track.slug} missing cover file at ${diskPath}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 10_000, `${track.slug} image file too small (${stat.size} bytes)`);
  }
});


