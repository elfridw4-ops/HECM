export type HeritageEpochId = 'toutes' | 'fondation' | 'gouvernance' | 'certifications';

export interface HeritageEpochFilter {
  id: HeritageEpochId;
  label: string;
}

export interface CareerStep {
  period: string;
  institution: string;
  role: string;
}

export interface AcademicDegree {
  year: string;
  title: string;
  detail: string;
}

export interface HeritageQuote {
  text: string;
  context: string;
}

export interface GovernanceMetric {
  value: string;
  label: string;
  detail: string;
}

export interface HeritageMilestone {
  id: string;
  year: string;
  dateLabel: string;
  epoch: Exclude<HeritageEpochId, 'toutes'>;
  epochLabel: string;
  title: string;
  location: string;
  summary: string;
  highlight: string;
}

export const HERITAGE_EPOCHS: readonly HeritageEpochFilter[] = [
  { id: 'toutes', label: 'Toutes les étapes' },
  { id: 'fondation', label: 'Fondation & campus' },
  { id: 'gouvernance', label: 'Gouvernance & CAMES' },
  { id: 'certifications', label: 'ICDL, prix & labos' },
];

export const FOUNDER_PROFILE = {
  kicker: 'Fondateur & Promoteur',
  name: 'Dr Bonaventure Aké Natondé',
  role: 'Promoteur de HECM — École Leader (fondée en 1999)',
  lead: 'Formé aux techniques quantitatives de gestion puis chef comptable dans l’industrie et enseignant-intendant avant de fonder HECM en 1999 avec environ 80 étudiants, il a structuré un réseau national de 10 campus accueillant aujourd’hui plus de 4 000 apprenants par an.',
  photoSrc: '/assets/heritage/ake-natonde.jpg',
  photoAlt:
    'Portrait du Dr Bonaventure Aké Natondé, fondateur et promoteur de HECM — École Leader',
  photoCaption:
    'Dr Bonaventure Aké Natondé, fondateur et promoteur de HECM — École Leader depuis 1999.',
  academicPath: [
    {
      year: '1988',
      title: 'Baccalauréat série C',
      detail: 'Mathématiques et sciences physiques',
    },
    {
      year: '1991',
      title: 'Baccalauréat série G2',
      detail: 'Techniques quantitatives de gestion',
    },
    {
      year: '2002',
      title: 'DEA en Sciences de gestion',
      detail: 'FASEG — Université d’Abomey-Calavi (parcours doctoral engagé dès 2009)',
    },
  ] as readonly AcademicDegree[],
  careerBeforeHecm: [
    {
      period: '1992 – 1993',
      institution: 'Complexe polytechnique Megan (Cotonou)',
      role: 'Professeur de techniques quantitatives de gestion et surveillant général',
    },
    {
      period: '1993 – 1995',
      institution: 'Fruitex Industrie',
      role: 'Chef comptable',
    },
    {
      period: '1995 – 1999',
      institution: 'Groupe PIGIER (Cotonou)',
      role: 'Professeur de techniques quantitatives de gestion et intendant',
    },
    {
      period: 'Depuis 1999',
      institution: 'HECM — École Leader',
      role: 'Fondateur & Promoteur : déploiement progressif de 1 à 10 campus au Bénin',
    },
  ] as readonly CareerStep[],
  quotes: [
    {
      text: '« Le succès de HECM, c’est en réalité son origine. »',
      context:
        '19 octobre 2024, Palais des Congrès de Cotonou (25 ans de HECM), en soulignant le choix de s’entourer de compétences académiques de premier plan.',
    },
    {
      text: '« Nous nous endettons pour investir au plus profond du Bénin. »',
      context:
        'Sur l’extension du réseau à 10 campus universitaires dans 9 villes, jusqu’à Kandi, Natitingou et Azovè.',
    },
  ] as readonly HeritageQuote[],
};

export const ACADEMIC_GOVERNANCE = {
  kicker: 'Gouvernance académique & recherche',
  director: {
    name: 'Pr Maxime Da Cruz',
    title: 'Directeur Académique de HECM — École Leader',
    appointed: 'Nommé le 31 juillet 2026',
    formerRole: 'Ancien Recteur de l’Université d’Abomey-Calavi (2017–2021)',
    photoSrc: '/assets/heritage/maxime-da-cruz.jpg',
    photoAlt:
      'Pr Maxime Da Cruz au pupitre officiel de HECM — École Leader lors de sa prise de fonction comme Directeur Académique',
    summary:
      'Son arrivée consolide le pilotage LMD, la structuration du Conseil scientifique et l’encadrement des nouvelles filières d’ingénierie et de gestion sur l’ensemble des dix campus.',
  },
  metrics: [
    {
      value: '50 000+',
      label: 'Apprenants formés',
      detail: 'Depuis la création en 1999 (~80 à l’origine ; 4 000+ inscrits en 2024)',
    },
    {
      value: '7 docteurs',
      label: 'Assistants assermentés (2024)',
      detail: 'En appui aux 6 nouvelles filières techniques et industrielles',
    },
    {
      value: '2 CAMES',
      label: 'Maîtres-assistants promus',
      detail: 'Promotions 2024 issues d’un corps permanent recruté dès 2017–2018',
    },
    {
      value: '1 000+',
      label: 'Certifiés ICDL',
      detail: 'Centre accrédité inauguré en février 2020 ; trophée ICDL Africa à Kigali (2021)',
    },
  ] as readonly GovernanceMetric[],
  pillars: [
    {
      title: '6 filières techniques déployées en 2024',
      description:
        'Génie Civil, Topographie, Eau et Assainissement, Génie Électrique, Froid et Climatisation, et Hôtellerie et Restauration, adossés à des enseignants docteurs assermentés.',
    },
    {
      title: 'Laboratoires & équipements de terrain',
      description:
        'Mise en service du laboratoire d’analyse de l’eau LACQE à Atrokpocodji le 5 décembre 2025 (en démarche d’accréditation ministérielle) et construction engagée d’un laboratoire de Génie Civil à Jéricho.',
    },
  ],
};

export const HERITAGE_MILESTONES: readonly HeritageMilestone[] = [
  {
    id: 'fondation-1999',
    year: '1999',
    dateLabel: '1999',
    epoch: 'fondation',
    epochLabel: 'Fondation & campus',
    title: 'Création de HECM à Cotonou',
    location: 'Cotonou',
    summary:
      'Ouverture de la Haute École de Commerce et de Management par Aké Natondé avec une première promotion d’environ 80 étudiants tournée vers la gestion et l’insertion professionnelle.',
    highlight: '~80 étudiants à l’ouverture',
  },
  {
    id: 'corps-permanent-2017',
    year: '2017',
    dateLabel: '2017–2018',
    epoch: 'gouvernance',
    epochLabel: 'Gouvernance & CAMES',
    title: 'Recrutement d’un corps enseignant permanent',
    location: 'Réseau HECM',
    summary:
      'Structuration d’une politique d’enseignants-chercheurs permanents pour renforcer l’encadrement LMD, la recherche appliquée et la continuité pédagogique.',
    highlight: 'Encadrement LMD permanent',
  },
  {
    id: 'ccib-icdl-2020',
    year: '2020',
    dateLabel: 'Fév. 2020',
    epoch: 'certifications',
    epochLabel: 'ICDL, prix & labos',
    title: 'Adhésion CCIB & Centre de test accrédité ICDL',
    location: 'Abomey-Calavi',
    summary:
      'Entrée à la Chambre de Commerce et d’Industrie du Bénin et inauguration le 10 février 2020 du centre ICDL en présence de Damien O’Sullivan, directeur général de la Fondation ICDL.',
    highlight: '1 000+ certifiés sur >7 modules',
  },
  {
    id: 'kigali-excellence-2021',
    year: '2021',
    dateLabel: 'Oct. 2021',
    epoch: 'certifications',
    epochLabel: 'ICDL, prix & labos',
    title: 'Trophée ICDL Africa à Kigali & 630+ lauréats nationaux',
    location: 'Kigali (Rwanda) · Cotonou',
    summary:
      'HECM figure parmi les 4 institutions distinguées au Rwanda par ICDL Africa, signe avec 15 entreprises pour les stages et réunit 630+ lauréats de Licence lors de la Nuit de l’Excellence (30 oct.).',
    highlight: '8 motos, 12 PC & 37 bons de stage',
  },
  {
    id: 'docteurs-etudes-2023',
    year: '2023',
    dateLabel: 'Oct. 2023',
    epoch: 'gouvernance',
    epochLabel: 'Gouvernance & CAMES',
    title: 'Assermentation de docteurs directeurs de site',
    location: 'Kandi & Akpakpa',
    summary:
      'Le 28 octobre 2023, à l’occasion de la 24e Soirée de l’Excellence, deux docteurs prêtent serment comme directeurs de site sur les campus de Kandi et d’Akpakpa.',
    highlight: 'Pilotage décentralisé des campus',
  },
  {
    id: 'azove-25ans-2024',
    year: '2024',
    dateLabel: 'Sept.–Oct. 2024',
    epoch: 'fondation',
    epochLabel: 'Fondation & campus',
    title: '10e campus à Azovè, 6 filières techniques & 25 ans',
    location: 'Azovè (Aplahoué) · Palais des Congrès',
    summary:
      'Inauguration du 10e campus à Azovè (30 sept.), intégration de 7 docteurs et 2 maîtres-assistants CAMES pour 6 nouvelles filières techniques, puis célébration des 25 ans le 19 octobre.',
    highlight: '10 campus · 4 000+ inscrits',
  },
  {
    id: 'labo-lacqe-2025',
    year: '2025',
    dateLabel: 'Déc. 2025',
    epoch: 'certifications',
    epochLabel: 'ICDL, prix & labos',
    title: 'Laboratoire d’analyse de l’eau LACQE & projet Génie Civil',
    location: 'Atrokpocodji & Jéricho',
    summary:
      'Inauguration le 5 décembre 2025 du Laboratoire d’Analyse et de Contrôle de la Qualité de l’Eau à Atrokpocodji (vers l’accréditation ministérielle) et lancement du laboratoire de Génie Civil à Jéricho.',
    highlight: 'Plateaux scientifiques dédiés',
  },
  {
    id: 'dacruz-shandong-2026',
    year: '2026',
    dateLabel: 'Juil.–Août 2026',
    epoch: 'gouvernance',
    epochLabel: 'Gouvernance & CAMES',
    title: 'Arrivée du Pr Maxime Da Cruz & programme 1-2-1 Chine',
    location: 'Direction Académique · Shandong',
    summary:
      'Prise de fonction le 31 juillet 2026 de l’ancien Recteur de l’UAC comme Directeur Académique, suivie du départ de la première cohorte binationale vers l’Université du Shandong en août 2026.',
    highlight: 'Direction Académique & mobilité 1-2-1',
  },
];
