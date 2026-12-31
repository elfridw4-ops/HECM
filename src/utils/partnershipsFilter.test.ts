import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  COMPLETED_INTERNSHIPS,
  PARTNER_RECORDS,
} from '../data/partnerships';
import {
  ALL_INTERNSHIP_POLES,
  ALL_PARTNER_SECTORS,
  filterInternshipsByPole,
  filterPartnersBySector,
  getInternshipPoles,
  getPartnerSectors,
  getPartnersWithOfficialLogo,
} from './partnershipsFilter';

test('partner records have unique IDs and all referenced official logos exist in public/', () => {
  const seenIds = new Set<string>();
  for (const partner of PARTNER_RECORDS) {
    assert.ok(!seenIds.has(partner.id), `Duplicate partner id: ${partner.id}`);
    seenIds.add(partner.id);
    if (partner.logoSrc) {
      const diskPath = path.join(
        process.cwd(),
        'public',
        partner.logoSrc.replace(/^\/+/, '')
      );
      assert.ok(
        fs.existsSync(diskPath),
        `Missing official logo file on disk for ${partner.id}: ${diskPath}`
      );
      const stats = fs.statSync(diskPath);
      assert.ok(stats.size > 500, `Logo file looks unexpectedly small: ${diskPath}`);
    }
  }
});

test('getPartnerSectors and filterPartnersBySector work accurately', () => {
  const sectors = getPartnerSectors(PARTNER_RECORDS);
  assert.equal(sectors[0], ALL_PARTNER_SECTORS);
  assert.ok(sectors.includes('Académique international'));
  assert.ok(sectors.includes('Banque & Conseil'));

  assert.equal(
    filterPartnersBySector(PARTNER_RECORDS, ALL_PARTNER_SECTORS).length,
    PARTNER_RECORDS.length
  );

  const intl = filterPartnersBySector(PARTNER_RECORDS, 'Académique international');
  assert.equal(intl.length, 4);
  assert.ok(intl.some((p) => p.id === 'esdes-lyon'));
  assert.ok(intl.some((p) => p.id === 'college-ellis'));
  assert.ok(intl.some((p) => p.id === 'shandong-polytechnic'));
  assert.ok(intl.some((p) => p.id === 'ipsic-niger'));
});

test('official logos collection includes verified institutional and corporate partners', () => {
  const withLogos = getPartnersWithOfficialLogo(PARTNER_RECORDS);
  assert.ok(withLogos.length >= 19);
  const logoIds = new Set(withLogos.map((p) => p.id));
  for (const expectedId of [
    'shandong-polytechnic',
    'esdes-lyon',
    'college-ellis',
    'ccib-benin',
    'anpe-benin',
    'icdl-international',
    'speak-up-africa',
    'orabank',
    'esa-recrutement',
    'savoir-plus-conseils',
    'cabinet-ese',
    'bookconekt-group',
    'benin-web-tv',
    'citech-groupe',
    'evenement-precis',
    'ete-sa-fifa',
    'clinique-fenou',
    'hopital-saint-jean',
    'agoualand',
  ]) {
    assert.ok(logoIds.has(expectedId), `Expected official logo for ${expectedId}`);
  }
});

test('internship poles extraction and filtering work accurately', () => {
  const poles = getInternshipPoles(COMPLETED_INTERNSHIPS);
  assert.equal(poles[0], ALL_INTERNSHIP_POLES);
  assert.equal(
    filterInternshipsByPole(COMPLETED_INTERNSHIPS, ALL_INTERNSHIP_POLES).length,
    COMPLETED_INTERNSHIPS.length
  );
  const agro = filterInternshipsByPole(
    COMPLETED_INTERNSHIPS,
    'Agroalimentaire & Qualité'
  );
  assert.equal(agro.length, 1);
  assert.match(agro[0].organization, /SOBEBRA/);
});
