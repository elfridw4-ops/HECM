export type TrackTuitionCategory = 'tertiaire' | 'industrielle' | 'special';

export interface TrancheBreakdown {
  id: string;
  label: string;
  sublabel?: string;
  annualTotal: number;
  annualFormatted: string;
  tranches: readonly [number, number, number];
  tranchesFormatted: readonly [string, string, string];
}

export interface RentreeMilestone {
  id: string;
  dateLabel: string;
  audience: string;
  modality: string;
  highlight?: boolean;
}

export interface RegistrationFeeTier {
  amount: number;
  formatted: string;
  scopeLabel: string;
  slugs: readonly string[];
}

export const TUITION_TRANCHE_DEADLINES: readonly [string, string, string] = [
  'À l’inscription',
  '02 décembre',
  '02 février',
];

export const REGISTRATION_FEE_TIERS: readonly RegistrationFeeTier[] = [
  {
    amount: 35000,
    formatted: '35 000 F CFA',
    scopeLabel: 'Toutes les autres filières (Licence & Master)',
    slugs: [],
  },
  {
    amount: 65000,
    formatted: '65 000 F CFA',
    scopeLabel: 'Hôtellerie et restauration, Eau et assainissement, Analyses biomédicales',
    slugs: [
      'licence-hotellerie-restauration',
      'licence-eau-assainissement',
      'licence-ab',
      'master-analyses-biomedicales',
    ],
  },
  {
    amount: 85000,
    formatted: '85 000 F CFA',
    scopeLabel: 'Géomètre topographe, Génie civil',
    slugs: ['licence-geometre-topographe', 'licence-genie-civil'],
  },
];

export const LICENCE_L1_L2_TUITION: readonly TrancheBreakdown[] = [
  {
    id: 'l12-tertiaire-jour',
    label: 'Licence 1 & 2 · Filières tertiaires',
    sublabel: 'Cours du jour',
    annualTotal: 415000,
    annualFormatted: '415 000 F CFA',
    tranches: [175000, 160000, 80000],
    tranchesFormatted: ['175 000 F', '160 000 F', '80 000 F'],
  },
  {
    id: 'l12-tertiaire-soir',
    label: 'Licence 1 & 2 · Filières tertiaires',
    sublabel: 'Cours du soir',
    annualTotal: 365000,
    annualFormatted: '365 000 F CFA',
    tranches: [164000, 140000, 61000],
    tranchesFormatted: ['164 000 F', '140 000 F', '61 000 F'],
  },
  {
    id: 'l12-industrielle-jour',
    label: 'Licence 1 & 2 · Filières industrielles',
    sublabel: 'Cours du jour',
    annualTotal: 440000,
    annualFormatted: '440 000 F CFA',
    tranches: [200000, 160000, 80000],
    tranchesFormatted: ['200 000 F', '160 000 F', '80 000 F'],
  },
  {
    id: 'l12-industrielle-soir',
    label: 'Licence 1 & 2 · Filières industrielles',
    sublabel: 'Cours du soir',
    annualTotal: 395000,
    annualFormatted: '395 000 F CFA',
    tranches: [170000, 140000, 85000],
    tranchesFormatted: ['170 000 F', '140 000 F', '85 000 F'],
  },
];

export const LICENCE_L3_TUITION: readonly TrancheBreakdown[] = [
  {
    id: 'l3-ancien-tertiaire',
    label: 'Licence 3 · Filières tertiaires',
    sublabel: 'Anciens étudiants',
    annualTotal: 640000,
    annualFormatted: '640 000 F CFA',
    tranches: [320000, 200000, 120000],
    tranchesFormatted: ['320 000 F', '200 000 F', '120 000 F'],
  },
  {
    id: 'l3-ancien-industrielle',
    label: 'Licence 3 · Filières industrielles',
    sublabel: 'Anciens étudiants',
    annualTotal: 670000,
    annualFormatted: '670 000 F CFA',
    tranches: [320000, 230000, 120000],
    tranchesFormatted: ['320 000 F', '230 000 F', '120 000 F'],
  },
  {
    id: 'l3-nouveau-tertiaire',
    label: 'Licence 3 · Filières tertiaires',
    sublabel: 'Nouveaux étudiants',
    annualTotal: 740000,
    annualFormatted: '740 000 F CFA',
    tranches: [320000, 250000, 170000],
    tranchesFormatted: ['320 000 F', '250 000 F', '170 000 F'],
  },
  {
    id: 'l3-nouveau-industrielle',
    label: 'Licence 3 · Filières industrielles',
    sublabel: 'Nouveaux étudiants',
    annualTotal: 770000,
    annualFormatted: '770 000 F CFA',
    tranches: [320000, 250000, 200000],
    tranchesFormatted: ['320 000 F', '250 000 F', '200 000 F'],
  },
];

export const MASTER_TUITION: readonly TrancheBreakdown[] = [
  {
    id: 'm1-ancien',
    label: 'Master 1 (1re année)',
    sublabel: 'Anciens étudiants',
    annualTotal: 914000,
    annualFormatted: '914 000 F CFA',
    tranches: [414000, 300000, 200000],
    tranchesFormatted: ['414 000 F', '300 000 F', '200 000 F'],
  },
  {
    id: 'm1-nouveau',
    label: 'Master 1 (1re année)',
    sublabel: 'Nouveaux étudiants',
    annualTotal: 964000,
    annualFormatted: '964 000 F CFA',
    tranches: [404000, 300000, 260000],
    tranchesFormatted: ['404 000 F', '300 000 F', '260 000 F'],
  },
  {
    id: 'm2-ancien',
    label: 'Master 2 (2e année)',
    sublabel: 'Anciens étudiants',
    annualTotal: 1064000,
    annualFormatted: '1 064 000 F CFA',
    tranches: [484000, 300000, 280000],
    tranchesFormatted: ['484 000 F', '300 000 F', '280 000 F'],
  },
  {
    id: 'm2-nouveau',
    label: 'Master 2 (2e année)',
    sublabel: 'Nouveaux étudiants',
    annualTotal: 1164000,
    annualFormatted: '1 164 000 F CFA',
    tranches: [484000, 400000, 280000],
    tranchesFormatted: ['484 000 F', '400 000 F', '280 000 F'],
  },
];

export const RENTREE_CALENDAR_2026_2027: readonly RentreeMilestone[] = [
  {
    id: 'journees-pedagogiques',
    dateLabel: 'Jeudi 26 & vendredi 27 août 2026',
    audience: 'Journées pédagogiques (à partir de 08h)',
    modality: 'HECM Jéricho · Équipes enseignantes',
  },
  {
    id: 'rentree-l3',
    dateLabel: 'Lundi 31 août 2026',
    audience: 'Rentrée des 3es années de Licence (L3)',
    modality: 'Cours du jour, cours du soir et e-learning',
    highlight: true,
  },
  {
    id: 'rentree-l2',
    dateLabel: 'Lundi 14 septembre 2026',
    audience: 'Rentrée des 2es années de Licence (L2)',
    modality: 'Cours du jour, cours du soir et e-learning',
  },
  {
    id: 'rentree-l1',
    dateLabel: 'Lundi 12 octobre 2026',
    audience: 'Rentrée des 1res années de Licence (L1)',
    modality: 'Cours du jour, cours du soir et e-learning',
    highlight: true,
  },
  {
    id: 'rentree-m2',
    dateLabel: 'Lundi 19 octobre 2026',
    audience: 'Rentrée des Masters 2 (M2)',
    modality: 'Cours du soir et e-learning',
  },
  {
    id: 'soiree-excellence',
    dateLabel: 'Samedi 24 octobre 2026',
    audience: 'Soirée de l’Excellence HECM',
    modality: 'Cérémonie officielle et remise des distinctions',
  },
  {
    id: 'rentree-m1',
    dateLabel: 'Lundi 26 octobre 2026',
    audience: 'Rentrée des Masters 1 (M1)',
    modality: 'Cours du soir et e-learning',
    highlight: true,
  },
];

export const OFFICIAL_LICENCE_DOSSIER: readonly string[] = [
  '2 photos d’identité récentes sur fond uni.',
  '1 extrait d’acte de naissance légalisé et copie d’une pièce d’identité en cours de validité.',
  'Copies légalisées des diplômes requis dont le Baccalauréat ou tout diplôme équivalent.',
  'Copies légalisées des relevés de notes des semestres déjà validés après le Baccalauréat (si entrée en semestre supérieur L2/L3).',
  '4 enveloppes timbrées à l’adresse des parents de l’apprenant (facultatif — non obligatoire).',
  'Justificatif de paiement du droit d’inscription et fiche générée sur hecm.inscription.africawebstudent.net (facultatif — non obligatoire).',
];

export const OFFICIAL_MASTER_DOSSIER: readonly string[] = [
  '2 photos d’identité récentes sur fond uni.',
  '1 extrait d’acte de naissance légalisé et pièce d’identité en cours de validité.',
  'Copie légalisée du diplôme ou de l’attestation de Licence (BAC+3) et des relevés de notes de L1, L2 et L3 (accès M1) ou de M1 validé (accès M2).',
  'Curriculum vitæ (pour les candidats professionnels).',
  '4 enveloppes timbrées à l’adresse des parents de l’apprenant (facultatif — non obligatoire).',
  'Justificatif de paiement du droit d’inscription et fiche générée sur hecm.inscription.africawebstudent.net (facultatif — non obligatoire).',
];

/** Retourne les frais officiels d’inscription (35 000 / 65 000 / 85 000 F CFA) d’une filière */
export function getRegistrationFeeForSlug(slug: string): {
  amount: number;
  formatted: string;
} {
  for (const tier of REGISTRATION_FEE_TIERS) {
    if (tier.slugs.includes(slug)) {
      return { amount: tier.amount, formatted: tier.formatted };
    }
  }
  return { amount: 35000, formatted: '35 000 F CFA' };
}

/** Retourne un résumé concis de la scolarité et des tranches pour une carte ou fiche filière */
export function getTrackPaymentScheduleText(params: {
  slug: string;
  cycle: 'Licence (BAC+3)' | 'Master (BAC+5)' | 'Mobilité & E-learning';
  category: TrackTuitionCategory;
}): string {
  const reg = getRegistrationFeeForSlug(params.slug);

  if (params.slug === 'mobilite-shandong-1-2-1') {
    return 'Conditions académiques, linguistiques et financières détaillées exclusivement au secrétariat du siège social HECM (Vons ORCA Deco Jéricho, 01 BP 3842 Cotonou).';
  }

  if (params.slug === 'e-learning-hecm') {
    return 'Droit d’inscription officiel de 35 000 F CFA (selon filière). Les barèmes L1/L2, L3 et Master M1/M2 suivent le tarif officiel réglable en 3 tranches (à l’inscription, 02 décembre et 02 février).';
  }

  if (params.cycle === 'Master (BAC+5)') {
    const exceptionNote =
      reg.amount !== 35000
        ? `Droit d’inscription spécifique de ${reg.formatted}. `
        : 'Droit d’inscription officiel de 35 000 F CFA. ';
    return `${exceptionNote}Scolarité Master 1 : 914 000 F CFA (anciens) ou 964 000 F CFA (nouveaux) ; Master 2 : 1 064 000 F CFA (anciens) ou 1 164 000 F CFA (nouveaux), en 3 tranches (à l’inscription, 02 décembre, 02 février).`;
  }

  if (params.category === 'industrielle') {
    return `Droit d’inscription officiel de ${reg.formatted}. Scolarité filières industrielles — L1/L2 : 440 000 F (jour) ou 395 000 F CFA/an (soir) ; L3 : 670 000 F (anciens) ou 770 000 F CFA (nouveaux), en 3 tranches (à l’inscription, 02 décembre, 02 février).`;
  }

  return `Droit d’inscription officiel de ${reg.formatted}. Scolarité filières tertiaires — L1/L2 : 415 000 F (jour) ou 365 000 F CFA/an (soir) ; L3 : 640 000 F (anciens) ou 740 000 F CFA (nouveaux), en 3 tranches (à l’inscription, 02 décembre, 02 février).`;
}

/** Formate un libellé de tarif compact sur une ligne pour les cartes du catalogue */
export function getCompactTrackCardPriceLabel(params: {
  slug: string;
  cycle: 'Licence (BAC+3)' | 'Master (BAC+5)' | 'Mobilité & E-learning';
  category: TrackTuitionCategory;
}): string {
  const reg = getRegistrationFeeForSlug(params.slug);
  if (params.slug === 'mobilite-shandong-1-2-1') {
    return 'Sur dossier · Siège';
  }
  if (params.slug === 'e-learning-hecm') {
    return `Inscr. ${reg.formatted.replace(' F CFA', ' F')}`;
  }
  if (params.cycle === 'Master (BAC+5)') {
    return `Inscr. ${reg.formatted.replace(' F CFA', ' F')} · Dès 914 000 F`;
  }
  if (params.category === 'industrielle') {
    return `Inscr. ${reg.formatted.replace(' F CFA', ' F')} · Dès 395 000 F`;
  }
  return `Inscr. ${reg.formatted.replace(' F CFA', ' F')} · Dès 365 000 F`;
}
