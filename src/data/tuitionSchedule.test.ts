import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LICENCE_L1_L2_TUITION,
  LICENCE_L3_TUITION,
  MASTER_TUITION,
  OFFICIAL_LICENCE_DOSSIER,
  OFFICIAL_MASTER_DOSSIER,
  REGISTRATION_FEE_TIERS,
  RENTREE_CALENDAR_2026_2027,
  getCompactTrackCardPriceLabel,
  getRegistrationFeeForSlug,
  getTrackPaymentScheduleText,
} from './tuitionSchedule';

test('all 3-tranche tuition breakdowns sum exactly to their annualTotal', () => {
  const allRows = [
    ...LICENCE_L1_L2_TUITION,
    ...LICENCE_L3_TUITION,
    ...MASTER_TUITION,
  ];
  assert.equal(allRows.length, 12);

  for (const row of allRows) {
    const sum = row.tranches[0] + row.tranches[1] + row.tranches[2];
    assert.equal(
      sum,
      row.annualTotal,
      `${row.id}: tranches (${row.tranches.join('+')}) must equal ${row.annualTotal}`
    );
  }
});

test('getRegistrationFeeForSlug resolves 35k, 65k, and 85k official fee tiers accurately', () => {
  assert.equal(REGISTRATION_FEE_TIERS.length, 3);

  // Filières à frais exceptionnels de 85 000 F CFA
  assert.equal(getRegistrationFeeForSlug('licence-genie-civil').amount, 85000);
  assert.equal(getRegistrationFeeForSlug('licence-geometre-topographe').amount, 85000);

  // Filières à frais exceptionnels de 65 000 F CFA
  assert.equal(getRegistrationFeeForSlug('licence-hotellerie-restauration').amount, 65000);
  assert.equal(getRegistrationFeeForSlug('licence-eau-assainissement').amount, 65000);
  assert.equal(getRegistrationFeeForSlug('licence-ab').amount, 65000);
  assert.equal(getRegistrationFeeForSlug('master-analyses-biomedicales').amount, 65000);

  // Filières au tarif standard de 35 000 F CFA
  assert.equal(getRegistrationFeeForSlug('licence-fca').amount, 35000);
  assert.equal(getRegistrationFeeForSlug('licence-ssi').amount, 35000);
  assert.equal(getRegistrationFeeForSlug('master-audit-controle-gestion').amount, 35000);
});

test('2026-2027 intake calendar and official dossiers distinguish mandatory vs optional items', () => {
  assert.equal(RENTREE_CALENDAR_2026_2027.length, 7);
  assert.ok(OFFICIAL_LICENCE_DOSSIER.some((item) => item.includes('2 photos')));
  assert.ok(OFFICIAL_MASTER_DOSSIER.some((item) => item.includes('2 photos')));

  for (const dossier of [OFFICIAL_LICENCE_DOSSIER, OFFICIAL_MASTER_DOSSIER]) {
    const envelopesItem = dossier.find((item) => item.includes('4 enveloppes timbrées'));
    const paymentItem = dossier.find((item) =>
      item.includes('Justificatif de paiement du droit d’inscription')
    );
    assert.ok(envelopesItem && envelopesItem.includes('non obligatoire'));
    assert.ok(paymentItem && paymentItem.includes('non obligatoire'));
    assert.ok(paymentItem.includes('hecm.inscription.africawebstudent.net'));
  }
});

test('payment schedule and compact card labels reflect cycle and category tuition rules', () => {
  const gcText = getTrackPaymentScheduleText({
    slug: 'licence-genie-civil',
    cycle: 'Licence (BAC+3)',
    category: 'industrielle',
  });
  assert.match(gcText, /85 000 F CFA/);
  assert.match(gcText, /440 000 F/);
  assert.match(gcText, /770 000 F CFA/);

  const hrLabel = getCompactTrackCardPriceLabel({
    slug: 'licence-hotellerie-restauration',
    cycle: 'Licence (BAC+3)',
    category: 'industrielle',
  });
  assert.equal(hrLabel, 'Inscr. 65 000 F · Dès 395 000 F');

  const fcaLabel = getCompactTrackCardPriceLabel({
    slug: 'licence-fca',
    cycle: 'Licence (BAC+3)',
    category: 'tertiaire',
  });
  assert.equal(fcaLabel, 'Inscr. 35 000 F · Dès 365 000 F');

  const masterAbLabel = getCompactTrackCardPriceLabel({
    slug: 'master-analyses-biomedicales',
    cycle: 'Master (BAC+5)',
    category: 'industrielle',
  });
  assert.equal(masterAbLabel, 'Inscr. 65 000 F · Dès 914 000 F');
});
