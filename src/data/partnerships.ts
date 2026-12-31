export type PartnerSector =
  | 'Académique international'
  | 'Institutionnel & Emploi'
  | 'Banque & Conseil'
  | 'Numérique & Médias'
  | 'Santé & Agroalimentaire'
  | 'Hôtellerie & Tourisme';

export type PartnerLogoSurface = 'light' | 'dark' | 'teal';

export interface PartnerRecord {
  id: string;
  name: string;
  sector: PartnerSector;
  location: string;
  agreementDate: string;
  summary: string;
  monogram: string;
  logoSrc?: string;
  logoSurface?: PartnerLogoSurface;
  featured?: boolean;
}

export type InternshipPole =
  | 'Agroalimentaire & Qualité'
  | 'Transport & Logistique'
  | 'Finance & Microfinance'
  | 'Informatique & Réseaux'
  | 'Administration publique'
  | 'Santé & Analyses';

export interface CompletedInternshipRecord {
  id: string;
  organization: string;
  pole: InternshipPole;
  trackLabel: string;
  location: string;
  deliverableType: string;
  topicSummary: string;
  sourceArchive: string;
}

export const PARTNER_RECORDS: readonly PartnerRecord[] = [
  // Académique international
  {
    id: 'shandong-polytechnic',
    name: 'Université Polytechnique de Shandong',
    sector: 'Académique international',
    location: 'Shandong, Chine',
    agreementDate: 'Programme 1‑2‑1 · Août 2026',
    summary:
      'Mobilité internationale 1‑2‑1 : 1re année à HECM (fondamentaux, chinois, anglais) suivie de 2 ans en robotique et informatique en Chine. Première cohorte de 6 étudiants partie fin août 2026.',
    monogram: 'SPU',
    logoSrc: '/assets/partners/shandong-polytechnic.png',
    logoSurface: 'dark',
    featured: true,
  },
  {
    id: 'esdes-lyon',
    name: 'ESDES Lyon Business School',
    sector: 'Académique international',
    location: 'Lyon, France',
    agreementDate: 'Convention · 31 juillet 2025',
    summary:
      'Accord de coopération internationale signé au siège de HECM Jéricho pour le développement des passerelles en management, échanges académiques et ouverture internationale.',
    monogram: 'ESD',
    logoSrc: '/assets/partners/esdes-lyon.png',
    logoSurface: 'light',
    featured: true,
  },
  {
    id: 'college-ellis',
    name: 'Collège Ellis',
    sector: 'Académique international',
    location: 'Québec, Canada',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Partenariat académique et professionnel conclu lors de la cérémonie d’octobre 2024 pour élargir les opportunités de formation et de mobilité nord-américaines.',
    monogram: 'ELL',
    logoSrc: '/assets/partners/college-ellis.svg',
    logoSurface: 'dark',
    featured: true,
  },
  {
    id: 'ipsic-niger',
    name: 'IPSIC — Institut Privé des Sciences de l’Information et de la Communication',
    sector: 'Académique international',
    location: 'Niamey, Niger',
    agreementDate: 'Convention · 31 juillet 2025',
    summary:
      'Coopération sous-régionale en journalisme, communication et échanges pédagogiques officialisée le 31 juillet 2025.',
    monogram: 'IPS',
  },

  // Institutionnel & Emploi
  {
    id: 'ccib-benin',
    name: 'CCIB — Chambre de Commerce et d’Industrie du Bénin',
    sector: 'Institutionnel & Emploi',
    location: 'Cotonou, Bénin',
    agreementDate: 'Membre officiel',
    summary:
      'Appartenance institutionnelle facilitant l’arrimage des programmes LMD aux besoins des entreprises béninoises et le placement en stage.',
    monogram: 'CCI',
    logoSrc: '/assets/partners/ccib-benin.png',
    logoSurface: 'light',
    featured: true,
  },
  {
    id: 'anpe-benin',
    name: 'ANPE — Agence Nationale pour la Promotion de l’Emploi',
    sector: 'Institutionnel & Emploi',
    location: 'Bénin',
    agreementDate: 'Protocole · 1er sept. 2021',
    summary:
      'Protocole d’accord cadre école-entreprise visant l’orientation, la facilitation des stages professionnels et l’insertion durable des diplômés.',
    monogram: 'ANP',
    logoSrc: '/assets/partners/anpe-benin.png',
    logoSurface: 'light',
    featured: true,
  },
  {
    id: 'icdl-international',
    name: 'ICDL — International Certification of Digital Literacy',
    sector: 'Institutionnel & Emploi',
    location: 'Centre de test accrédité HECM',
    agreementDate: 'Accréditation active',
    summary:
      'Certification internationale des compétences numériques intégrée dès la Licence sur les campus HECM pour renforcer l’employabilité immédiate.',
    monogram: 'ICD',
    logoSrc: '/assets/partners/icdl-official.svg',
    logoSurface: 'light',
    featured: true,
  },
  {
    id: 'speak-up-africa',
    name: 'Speak Up Africa & PNLP',
    sector: 'Institutionnel & Emploi',
    location: 'Bénin · Campus HECM',
    agreementDate: 'Partenariat citoyen · 2024',
    summary:
      'Campagne étudiante de mobilisation sanitaire autour du Fonds Zéro Palu ayant réuni 2 047 500 F CFA à travers les campus.',
    monogram: 'SUA',
    logoSrc: '/assets/partners/speak-up-africa.svg',
    logoSurface: 'light',
  },

  // Banque & Conseil
  {
    id: 'orabank',
    name: 'Orabank Bénin',
    sector: 'Banque & Conseil',
    location: 'Cotonou, Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Partenariat bancaire et financier conclu pour l’accueil de stagiaires des filières Finance, Comptabilité, Audit et Banque-Assurance.',
    monogram: 'ORA',
    logoSrc: '/assets/partners/orabank.jpg',
    logoSurface: 'light',
    featured: true,
  },
  {
    id: 'esa-recrutement',
    name: 'ESA Recrutement',
    sector: 'Banque & Conseil',
    location: 'Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Cabinet de ressources humaines et d’intérim associé à la préparation à l’entretien et à la mise en relation avec les recruteurs.',
    monogram: 'ESA',
    logoSrc: '/assets/partners/esa-recrutement.svg',
    logoSurface: 'light',
  },
  {
    id: 'cabinet-ascenciel',
    name: 'Cabinet Ascenciel',
    sector: 'Banque & Conseil',
    location: 'Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Partenaire conseil accompagnant l’immersion professionnelle et l’insertion des jeunes diplômés.',
    monogram: 'ASC',
  },
  {
    id: 'savoir-plus-conseils',
    name: 'Savoir Plus Conseils',
    sector: 'Banque & Conseil',
    location: 'Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Cabinet d’expertise et de conseil intégré à la vague de conventions école-entreprise d’octobre 2024.',
    monogram: 'SPC',
    logoSrc: '/assets/partners/savoir-plus-conseils.png',
    logoSurface: 'dark',
  },
  {
    id: 'mehd-consulting',
    name: 'MEHD Consulting',
    sector: 'Banque & Conseil',
    location: 'Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Structure de conseil partenaire pour les stages en gestion, organisation et accompagnement de projets.',
    monogram: 'MEH',
  },
  {
    id: 'redip-benin',
    name: 'REDIP Bénin',
    sector: 'Banque & Conseil',
    location: 'Abomey-Calavi, Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Partenaire de formation professionnelle et d’entrepreneuriat signataire de la convention du 10 octobre 2024.',
    monogram: 'RED',
  },
  {
    id: 'cabinet-ese',
    name: 'Cabinet Études Supérieures à l’Étranger (ESE)',
    sector: 'Banque & Conseil',
    location: 'Cotonou, Bénin',
    agreementDate: 'Convention · 31 juillet 2025',
    summary:
      'Partenaire d’orientation et d’accompagnement pour la mobilité étudiante internationale.',
    monogram: 'ESE',
    logoSrc: '/assets/partners/cabinet-ese.svg',
    logoSurface: 'dark',
  },

  // Numérique & Médias
  {
    id: 'bookconekt-group',
    name: 'Bookconekt Group',
    sector: 'Numérique & Médias',
    location: 'Cotonou, Bénin',
    agreementDate: 'Convention · 31 juillet 2025',
    summary:
      'Librairie 100 % digitale agréée et acteur EdTech partenaire pour la diffusion documentaire, le numérique éducatif et l’accueil de stagiaires.',
    monogram: 'BCK',
    logoSrc: '/assets/partners/bookconekt.png',
    logoSurface: 'light',
    featured: true,
  },
  {
    id: 'benin-web-tv',
    name: 'Bénin Web TV',
    sector: 'Numérique & Médias',
    location: 'Cotonou, Bénin',
    agreementDate: 'Protocole · 1er sept. 2021',
    summary:
      'Groupe de média en ligne partenaire pour les stages pratiques en journalisme, communication digitale et production éditoriale.',
    monogram: 'BWT',
    logoSrc: '/assets/partners/benin-web-tv.png',
    logoSurface: 'dark',
    featured: true,
  },
  {
    id: 'opendigitizer',
    name: 'Opendigitizer',
    sector: 'Numérique & Médias',
    location: 'Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Entreprise de solutions digitales et de développement logiciel partenaire pour l’accueil des étudiants en génie informatique et marketing digital.',
    monogram: 'OPD',
  },
  {
    id: 'citech-groupe',
    name: 'CITECH Groupe',
    sector: 'Numérique & Médias',
    location: 'Bénin',
    agreementDate: 'Protocole école-entreprise',
    summary:
      'Entreprise technologique et de services partenaire sur les parcours informatiques, réseaux et systèmes d’information.',
    monogram: 'CIT',
    logoSrc: '/assets/partners/citech-groupe.png',
    logoSurface: 'light',
  },
  {
    id: 'evenement-precis',
    name: 'L’Événement Précis',
    sector: 'Numérique & Médias',
    location: 'Cotonou, Bénin',
    agreementDate: 'Protocole · 1er sept. 2021',
    summary:
      'Quotidien national partenaire offrant des terrains d’immersion aux promotions de Journalisme et Communication.',
    monogram: 'EP',
    logoSrc: '/assets/partners/evenement-precis.jpg',
    logoSurface: 'light',
  },

  // Santé & Agroalimentaire
  {
    id: 'ete-sa-fifa',
    name: 'ETE SA — Eau minérale FIFA de Sainte Luce',
    sector: 'Santé & Agroalimentaire',
    location: 'Tori-Bossito, Bénin',
    agreementDate: 'Engagement stages · 2023–2024',
    summary:
      'Industrie agroalimentaire certifiée ISO 22000:2018 ouvrant régulièrement des places de stage pratiques aux étudiants de Licence et Master HECM.',
    monogram: 'ETE',
    logoSrc: '/assets/partners/ete-sa-fifa.png',
    logoSurface: 'light',
    featured: true,
  },
  {
    id: 'avi-labo',
    name: 'AVI-LABO',
    sector: 'Santé & Agroalimentaire',
    location: 'Cotonou, Bénin',
    agreementDate: 'Convention · 31 juillet 2025',
    summary:
      'Laboratoire d’analyses médicales partenaire pour les stages pratiques de la filière Analyses Biomédicales.',
    monogram: 'AVI',
  },
  {
    id: 'clinique-fenou',
    name: 'Clinique Fenou',
    sector: 'Santé & Agroalimentaire',
    location: 'Porto-Novo, Bénin',
    agreementDate: 'Convention · 31 juillet 2025',
    summary:
      'Établissement de santé partenaire accueillant des stagiaires en Analyses Biomédicales et gestion hospitalière.',
    monogram: 'FEN',
    logoSrc: '/assets/partners/clinique-fenou.jpg',
    logoSurface: 'light',
  },
  {
    id: 'hopital-zone-calavi',
    name: 'Hôpital de zone Abomey-Calavi / Sô-Ava',
    sector: 'Santé & Agroalimentaire',
    location: 'Abomey-Calavi, Bénin',
    agreementDate: 'Protocole · 1er sept. 2021',
    summary:
      'Structure hospitalière publique partenaire pour l’immersion clinique des filières biomédicales.',
    monogram: 'HZC',
  },
  {
    id: 'hopital-la-croix-zinvie',
    name: 'Hôpital La Croix de Zinvié',
    sector: 'Santé & Agroalimentaire',
    location: 'Zinvié, Bénin',
    agreementDate: 'Protocole · 1er sept. 2021',
    summary:
      'Centre hospitalier partenaire pour la formation pratique et les stages académiques en laboratoire.',
    monogram: 'HCZ',
  },
  {
    id: 'hopital-padre-pio',
    name: 'Hôpital Padré Pio',
    sector: 'Santé & Agroalimentaire',
    location: 'Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Établissement hospitalier signataire de la vague de partenariats d’octobre 2024.',
    monogram: 'HPP',
  },
  {
    id: 'hopital-saint-jean',
    name: 'Hôpital Saint Jean',
    sector: 'Santé & Agroalimentaire',
    location: 'Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Structure de santé partenaire pour l’accueil des stagiaires de HECM.',
    monogram: 'HSJ',
    logoSrc: '/assets/partners/hopital-saint-jean.png',
    logoSurface: 'light',
  },

  // Hôtellerie & Tourisme
  {
    id: 'agoualand',
    name: 'Agoualand',
    sector: 'Hôtellerie & Tourisme',
    location: 'Abomey-Calavi (Togba), Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Complexe touristique, hôtelier et de loisirs partenaire pour l’accueil de stagiaires en Tourisme, Hôtellerie-Restauration et Marketing.',
    monogram: 'AGL',
    logoSrc: '/assets/partners/agoualand.png',
    logoSurface: 'light',
    featured: true,
  },
  {
    id: 'residences-esay-hotel',
    name: 'Résidences Esay Hôtel',
    sector: 'Hôtellerie & Tourisme',
    location: 'Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Établissement hôtelier partenaire pour les stages pratiques en hôtellerie, accueil et gestion de services.',
    monogram: 'ESY',
  },
  {
    id: 'tourisme-4-life',
    name: 'Tourisme 4 Life',
    sector: 'Hôtellerie & Tourisme',
    location: 'Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Agence et structure touristique partenaire des filières Tourisme et Loisirs.',
    monogram: 'T4L',
  },
  {
    id: 'restaurant-ladresse',
    name: 'Restaurant L’Adresse',
    sector: 'Hôtellerie & Tourisme',
    location: 'Abomey-Calavi, Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Structure de restauration partenaire pour les stages appliqués de la filière Hôtellerie & Restauration.',
    monogram: 'ADR',
  },
  {
    id: 'ong-femme-et-vie',
    name: 'ONG Femme et Vie',
    sector: 'Hôtellerie & Tourisme',
    location: 'Bénin',
    agreementDate: 'Convention · 10 octobre 2024',
    summary:
      'Organisation partenaire pour les projets associatifs, l’engagement citoyen et la gestion de projets.',
    monogram: 'OFV',
  },
];

export const COMPLETED_INTERNSHIPS: readonly CompletedInternshipRecord[] = [
  {
    id: 'stage-sobebra',
    organization: 'SOBEBRA (Société Béninoise de Brasseries)',
    pole: 'Agroalimentaire & Qualité',
    trackLabel: 'Licence Professionnelle · Contrôle Qualité & Génie Agroalimentaire',
    location: 'Cotonou, Bénin',
    deliverableType: 'Mémoire soutenu (HECM Cotonou)',
    topicSummary:
      'Travaux de fin de cycle sur la maîtrise de la qualité des eaux dans les industries agroalimentaires : étude de cas réalisée sur le site industriel de la SOBEBRA.',
    sourceArchive: 'Répertoire MemoireOnline · HECM Cotonou',
  },
  {
    id: 'stage-port-cotonou',
    organization: 'Port Autonome de Cotonou (PAC)',
    pole: 'Transport & Logistique',
    trackLabel: 'Licence & BTS · Transport et Logistique',
    location: 'Cotonou, Bénin',
    deliverableType: 'Rapport de stage & mémoire',
    topicSummary:
      'Immersions en chaîne logistique portuaire, transit maritime et application opérationnelle du code international ISPS au sein des services du Port de Cotonou.',
    sourceArchive: 'Archives académiques publiques · HECM Bénin',
  },
  {
    id: 'stage-clcam',
    organization: 'CLCAM & Réseaux de microfinance',
    pole: 'Finance & Microfinance',
    trackLabel: 'Licence · Finance, Comptabilité, Audit & Banque',
    location: 'Réseau national, Bénin',
    deliverableType: 'Rapport de stage professionnel',
    topicSummary:
      'Stages pratiques axés sur la gestion de trésorerie, le suivi des opérations comptables et l’analyse de la politique d’octroi de crédit.',
    sourceArchive: 'Archives académiques · MESRS / HECM',
  },
  {
    id: 'stage-comtel',
    organization: 'Comtel Technologies',
    pole: 'Informatique & Réseaux',
    trackLabel: 'Licence · Réseaux Informatiques & Télécommunications (RIT)',
    location: 'Cotonou, Bénin',
    deliverableType: 'Rapport de stage technique',
    topicSummary:
      'Stages d’immersion en administration réseaux, infrastructures de télécommunications et déploiement d’applications web et services numériques.',
    sourceArchive: 'Archives académiques · HECM Bénin',
  },
  {
    id: 'stage-mairies',
    organization: 'Mairie d’Adjarra & Mairie d’Avrankou',
    pole: 'Administration publique',
    trackLabel: 'BTS / Licence · Assistanat de Direction & Collectivités Locales',
    location: 'Ouémé, Bénin',
    deliverableType: 'Rapports de stage de fin de formation',
    topicSummary:
      'Stages administratifs au sein des secrétariats de direction et services municipaux : gestion du courrier, organisation administrative et appui aux collectivités.',
    sourceArchive: 'Archives académiques · HECM Porto-Novo / Cotonou',
  },
  {
    id: 'stage-hopitaux-zone',
    organization: 'Hôpitaux de zone & laboratoires partenaires',
    pole: 'Santé & Analyses',
    trackLabel: 'Licence · Analyses Biomédicales (AB)',
    location: 'Abomey-Calavi, Zinvié, Porto-Novo',
    deliverableType: 'Comptes rendus de stage clinique',
    topicSummary:
      'Stages pratiques encadrés en laboratoire hospitalier (Hôpital de zone d’Abomey-Calavi / Sô-Ava, Hôpital La Croix de Zinvié) sur les protocoles d’analyses biomédicales.',
    sourceArchive: 'Conventions hospitalières & archives HECM',
  },
];
