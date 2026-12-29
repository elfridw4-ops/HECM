import {
  OFFICIAL_LICENCE_DOSSIER,
  OFFICIAL_MASTER_DOSSIER,
  TrackTuitionCategory,
} from './tuitionSchedule';
import {
  NEW_LICENCE_INDUSTRIELLES,
  NEW_LICENCE_TERTIAIRES,
  NEW_MASTER_TRACKS,
} from './formationsCatalogAdditions';

export type FormationCycle =
  | 'Licence (BAC+3)'
  | 'Master (BAC+5)'
  | 'Mobilité & E-learning';

export type FormationDomain =
  | 'Gestion & Finance'
  | 'Commerce & Communication'
  | 'Droit, Économie & Gouvernance'
  | 'Sciences & Technologies'
  | 'Services & Tourisme'
  | 'Mobilité & Distance';

export interface FormationCurriculumPillar {
  title: string;
  topics: string[];
}

export interface FormationTrack {
  slug: string;
  code: string;
  title: string;
  cycle: FormationCycle;
  enrolCycleId: 'licence' | 'master' | 'toutes';
  domain: FormationDomain;
  tuitionCategory: TrackTuitionCategory;
  duration: string;
  schedule: string;
  prerequisites: string;
  tuitionSummary: string;
  accreditation: string;
  campusesNote: string;
  imageSrc: string;
  altText: string;
  imageCaption: string;
  excerpt: string;
  overview: string[];
  curriculumPillars: FormationCurriculumPillar[];
  debouches: string[];
  requiredDocuments: string[];
  sourceLabel: string;
}

const LICENCE_DOSSIER = [...OFFICIAL_LICENCE_DOSSIER];
const MASTER_DOSSIER = [...OFFICIAL_MASTER_DOSSIER];

const TERTIAIRE_LICENCE_TUITION =
  'Droit d’inscription 35 000 F CFA · Scolarité tertiaire L1/L2 : 415 000 F (jour) ou 365 000 F (soir) ; L3 : 640 000 F (anciens) ou 740 000 F CFA (nouveaux).';

const INDUSTRIELLE_LICENCE_TUITION_35K =
  'Droit d’inscription 35 000 F CFA · Scolarité industrielle L1/L2 : 440 000 F (jour) ou 395 000 F (soir) ; L3 : 670 000 F (anciens) ou 770 000 F CFA (nouveaux).';

const MASTER_OFFICIAL_TUITION_35K =
  'Droit d’inscription 35 000 F CFA · M1 : 914 000 F (anciens) ou 964 000 F (nouveaux) ; M2 : 1 064 000 F (anciens) ou 1 164 000 F CFA (nouveaux).';

const BASE_LICENCES: FormationTrack[] = [
  // ======================== LICENCES PROFESSIONNELLES ========================
  {
    slug: 'licence-fca',
    code: 'FCA',
    title: 'Finance, Comptabilité et Audit',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries C, D ou G2 recommandées ; autres séries acceptées en assumant les prérequis comptables/mathématiques).',
    tuitionSummary: TERTIAIRE_LICENCE_TUITION,
    accreditation:
      'Système LMD (MESRS / CAMES) · Préparation bureautique & tableur certifiée ICDL',
    campusesNote:
      'Disponible sur les campus HECM (Cotonou Jéricho & Akpakpa, Abomey-Calavi, Atrokpocodji, Porto-Novo, Bohicon, Parakou, Natitingou, Kandi selon effectifs).',
    imageSrc: '/assets/formations/licence-fca.jpg',
    altText: 'Feuille de calcul comptable, états financiers et suivi budgétaire pour la Licence Finance, Comptabilité et Audit',
    imageCaption: 'Comptabilité générale et analytique SYSCOHADA, fiscalité et audit financier.',
    excerpt:
      'Maîtriser les normes comptables SYSCOHADA révisées, l’analyse financière, la fiscalité des entreprises et les techniques d’audit interne et externe.',
    overview: [
      'Pilier historique de HECM — École Leader depuis 1999, la Licence professionnelle Finance, Comptabilité et Audit (FCA) forme des collaborateurs immédiatement opérationnels dans les directions financières, les cabinets d’expertise comptable et les administrations économiques au Bénin et dans l’espace UEMOA.',
      'Le programme articule dès la première année la comptabilité générale et analytique selon le référentiel SYSCOHADA révisé, le contrôle budgétaire, la fiscalité béninoise et l’usage avancé des logiciels comptables et tableurs validé par la certification ICDL.',
      'En troisième année, les étudiantes et étudiants consolident leurs acquis lors d’un stage obligatoire en entreprise ou en cabinet et soutiennent un mémoire professionnel devant un jury académique et métier.',
    ],
    curriculumPillars: [
      {
        title: 'Comptabilité & Normes OHADA',
        topics: [
          'Comptabilité générale et des sociétés (SYSCOHADA révisé)',
          'Comptabilité analytique et calcul des coûts de revient',
          'Élaboration et lecture des états financiers annuels',
        ],
      },
      {
        title: 'Finance, Trésorerie & Fiscalité',
        topics: [
          'Analyse financière, diagnostic de rentabilité et BFR',
          'Gestion de trésorerie et choix de financement',
          'Droit fiscal béninois, TVA, impôts sur les sociétés et paie',
        ],
      },
      {
        title: 'Audit, Contrôle & Outils Numériques',
        topics: [
          'Méthodologie d’audit comptable, financier et contrôle interne',
          'Contrôle de gestion, budgets prévisionnels et tableaux de bord',
          'Pratique de gestion informatisée (Sage/Saari) et certification ICDL',
        ],
      },
    ],
    debouches: [
      'Comptable d’entreprise ou assistant en cabinet d’expertise comptable',
      'Auditeur financier junior (interne ou externe)',
      'Contrôleur de gestion assistant et analyste budgétaire',
      'Gestionnaire de trésorerie et collaborateur fiscal',
      'Poursuite en Master Audit et Contrôle de Gestion ou Fiscalité à HECM',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-bfa',
    code: 'BFA',
    title: 'Banque, Finance et Assurance',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries C, D ou G2 recommandées ; autres séries acceptées en assumant les prérequis quantitatifs).',
    tuitionSummary: TERTIAIRE_LICENCE_TUITION,
    accreditation:
      'Système LMD (MESRS / CAMES) · Réseau d’entreprises et partenaires financiers membres de la CCIB',
    campusesNote:
      'Filière proposée sur les pôles Cotonou (Jéricho, Akpakpa), Abomey-Calavi, Porto-Novo et campus régionaux selon ouverture annuelle.',
    imageSrc: '/assets/formations/licence-bfa.jpg',
    altText: 'Architecture bancaire et salle des coffres illustrant la Licence Banque, Finance et Assurance',
    imageCaption: 'Techniques bancaires UMOA, analyse de crédit PME et réglementation CIMA.',
    excerpt:
      'Préparer les métiers de la banque commerciale, des systèmes financiers décentralisés (SFD) et de l’assurance dans l’espace UEMOA.',
    overview: [
      'La Licence Banque, Finance et Assurance (BFA) répond aux besoins précis des banques de la place béninoise, des institutions de microfinance et des compagnies d’assurance en profils rigoureux sur le risque et l’accompagnement clientèle.',
      'Les enseignements couvrent l’économie monétaire et bancaire de la BCEAO, l’analyse des dossiers de crédit aux particuliers et aux PME, les opérations de commerce international ainsi que la tarification et la gestion des sinistres en assurance.',
      'Une immersion en établissement financier ou société d’assurance permet de relier la théorie réglementaire (CIMA, UMOA) à la pratique quotidienne du guichet, du back-office et du conseil.',
    ],
    curriculumPillars: [
      {
        title: 'Opérations & Techniques Bancaires',
        topics: [
          'Environnement monétaire UMOA et réglementation BCEAO',
          'Moyens de paiement, opérations de caisse et commerce extérieur',
          'Relation client bancaire et conformité KYC / LCB-FT',
        ],
      },
      {
        title: 'Analyse de Crédit & Finance',
        topics: [
          'Mathématiques financières et évaluation des placements',
          'Montage et analyse du risque de crédit particuliers et PME',
          'Gestion des Systèmes Financiers Décentralisés (microfinance)',
        ],
      },
      {
        title: 'Assurance & Droit CIMA',
        topics: [
          'Principes juridiques du contrat d’assurance (Code CIMA)',
          'Produits d’assurance vie, santé, automobile et multirisques',
          'Souscription, tarification et gestion des sinistres',
        ],
      },
    ],
    debouches: [
      'Chargé(e) de clientèle particuliers ou professionnels en banque',
      'Analyste crédit et gestionnaire de portefeuille en SFD / microfinance',
      'Conseiller(ère) et souscripteur en compagnie ou courtage d’assurance',
      'Opérateur back-office bancaire et opérations internationales',
      'Poursuite en Master Banque et Assurance à HECM',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-mcc',
    code: 'MCC',
    title: 'Marketing, Communication et Commerce',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Commerce & Communication',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries A, B, C, D, G2 ou G3 recommandées).',
    tuitionSummary: TERTIAIRE_LICENCE_TUITION,
    accreditation:
      'Système LMD (MESRS / CAMES) · Certification numérique ICDL et réseau entreprises CCIB',
    campusesNote:
      'Disponible sur les principaux campus du Sud, Centre et Nord Bénin.',
    imageSrc: '/assets/formations/licence-mcc.jpg',
    altText: 'Équipe créative présentant une stratégie marketing et commerciale',
    imageCaption: 'Stratégie de marque, action commerciale B2B/B2C et communication digitale.',
    excerpt:
      'Concevoir des stratégies de marque, piloter l’action commerciale et déployer le marketing digital sur les marchés ouest-africains.',
    overview: [
      'La Licence Marketing, Communication et Commerce (MCC) prépare des professionnels capables de développer le chiffre d’affaires des entreprises, de structurer des campagnes de communication et d’animer la relation client sur le terrain comme en ligne.',
      'Le cursus associe études de marché, comportement du consommateur, négociation B2B/B2C, communication institutionnelle et stratégie digitale adaptée aux usages réels des audiences béninoises et sous-régionales.',
      'Des études de cas réels, ateliers de pitch commercial et un stage de fin de cycle en entreprise préparent l’accès rapide aux responsabilités commerciales et marketing.',
    ],
    curriculumPillars: [
      {
        title: 'Stratégie Marketing & Études',
        topics: [
          'Marketing fondamental, segmentation et positionnement',
          'Études de marché quantitatives et qualitatives',
          'Gestion de produit, politique de prix et de distribution',
        ],
      },
      {
        title: 'Action Commerciale & Négociation',
        topics: [
          'Techniques de vente, prospection et négociation commerciale',
          'Animation d’équipe commerciale et merchandising',
          'Gestion de la relation client (CRM) et fidélisation',
        ],
      },
      {
        title: 'Communication & Marketing Digital',
        topics: [
          'Stratégie de communication média et hors-média',
          'Création de contenus numériques, réseaux sociaux et e-commerce',
          'Relations publiques et communication événementielle',
        ],
      },
    ],
    debouches: [
      'Responsable commercial junior ou attaché(e) commercial(e)',
      'Assistant(e) chef de produit ou chargé(e) d’études marketing',
      'Chargé(e) de communication d’entreprise et social media manager',
      'Responsable point de vente ou coordinateur(trice) trade marketing',
      'Poursuite en Master Marketing Stratégique et Publicité à HECM',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-grh',
    code: 'GRH',
    title: 'Gestion des Ressources Humaines',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries A, B, C, D, G1, G2 ou G3 recommandées).',
    tuitionSummary: TERTIAIRE_LICENCE_TUITION,
    accreditation:
      'Système LMD (MESRS / CAMES) · Centre de test ICDL et partenaires employeurs membres de la CCIB',
    campusesNote:
      'Filière proposée sur les campus de Cotonou, Abomey-Calavi, Porto-Novo et sur les antennes régionales.',
    imageSrc: '/assets/formations/licence-grh.jpg',
    altText: 'Candidats et responsables RH lors d’un processus de recrutement en entreprise',
    imageCaption: 'Administration du personnel, droit du travail béninois, paie et recrutement.',
    excerpt:
      'Administrer le personnel, maîtriser le droit du travail béninois, gérer la paie et accompagner le recrutement et les compétences.',
    overview: [
      'La Licence Gestion des Ressources Humaines (GRH) forme des spécialistes capables de concilier rigueur juridique, administration sociale et développement humain au sein des entreprises privées, ONG et administrations publiques.',
      'Le parcours s’appuie sur une maîtrise approfondie du Code du travail en République du Bénin, du calcul de la paie et des charges sociales (CNSS, ITS), ainsi que des processus de recrutement, d’intégration et de gestion prévisionnelle des emplois et des compétences (GPEC).',
      'Encadrés par des praticiens et enseignants permanents, les diplômés savent tenir les dossiers réglementaires du personnel et contribuer à un climat social constructif.',
    ],
    curriculumPillars: [
      {
        title: 'Administration & Droit Social',
        topics: [
          'Droit du travail béninois, contrats et rupture conventionnelle',
          'Relations sociales, conventions collectives et prévention des conflits',
          'Hygiène, sécurité au travail et obligations employeur',
        ],
      },
      {
        title: 'Paie & Pilotage Social',
        topics: [
          'Traitement mensuel de la paie, primes, retenues et déclarations CNSS',
          'Tableaux de bord sociaux, absentéisme et masse salariale',
          'Outils SIRH et certification bureautique ICDL',
        ],
      },
      {
        title: 'Recrutement & Développement RH',
        topics: [
          'Analyse des postes, sourcing et conduite d’entretiens de recrutement',
          'Ingénierie de formation et évaluation annuelle des performances',
          'Communication interne et marque employeur',
        ],
      },
    ],
    debouches: [
      'Assistant(e) en gestion des ressources humaines',
      'Gestionnaire de paie et d’administration du personnel',
      'Chargé(e) de recrutement et de suivi de la formation',
      'Collaborateur(trice) en cabinet de conseil RH ou agence d’intérim',
      'Poursuite en Master Administration et Gestion des Ressources Humaines',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-tl',
    code: 'TL',
    title: 'Transport et Logistique',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites:
      'Tout Baccalauréat ou équivalent, toutes séries (C, D, G2 ou G3 recommandées).',
    tuitionSummary: TERTIAIRE_LICENCE_TUITION,
    accreditation:
      'Système LMD (MESRS / CAMES) · Proche de l’écosystème portuaire et transit de Cotonou (CCIB)',
    campusesNote:
      'Forte demande sur Cotonou (Jéricho, Akpakpa), Abomey-Calavi et campus connectés aux corridors logistiques.',
    imageSrc: '/assets/formations/licence-tl.jpg',
    altText: 'Terminal portuaire à conteneurs et navires de fret illustrant la Licence Transport et Logistique',
    imageCaption: 'Opérations portuaires, transit douanier UEMOA et transport multimodal.',
    excerpt:
      'Organiser la chaîne d’approvisionnement, piloter le transit douanier, gérer les entrepôts et coordonner les transports multimodaux.',
    overview: [
      'Au carrefour portuaire et régional de l’Afrique de l’Ouest, la Licence Transport et Logistique (TL) répond à la croissance constante des activités de fret, de transit douanier et de distribution au Bénin.',
      'Le programme forme à la gestion des achats et des stocks, à l’exploitation des entrepôts, aux Incoterms et réglementations douanières de l’UEMOA/CEDEAO, ainsi qu’à l’organisation des flux routiers, maritimes et aériens.',
      'Les stages auprès de transitaires, armateurs, sociétés d’import-export et groupes industriels consolident l’opérationnalité dès la fin de la Licence.',
    ],
    curriculumPillars: [
      {
        title: 'Achats, Stocks & Entreposage',
        topics: [
          'Gestion des approvisionnements et sélection des fournisseurs',
          'Méthodes de pilotage des stocks et inventaires tournants',
          'Implantation, sûreté et exploitation des plates-formes logistiques',
        ],
      },
      {
        title: 'Transport Multimodal & Fret',
        topics: [
          'Transport maritime, routier international, ferroviaire et aérien',
          'Gestion de flotte de véhicules et planification des tournées',
          'Assurance transport et gestion des avaries',
        ],
      },
      {
        title: 'Commerce International & Douane',
        topics: [
          'Incoterms ICC, crédit documentaire et liasse import-export',
          'Procédures de dédouanement, transit et fiscalité douanière',
          'Outils de suivi logistique et système d’information supply chain',
        ],
      },
    ],
    debouches: [
      'Assistant(e) ou responsable logistique et supply chain',
      'Agent de transit, déclarant ou collaborateur chez un commissionnaire en douane',
      'Gestionnaire d’entrepôt, des stocks et des approvisionnements',
      'Exploitant(e) de transport / gestionnaire de parc automobile',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-egp',
    code: 'EGP',
    title: 'Entrepreneuriat et Gestion des Projets',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites: 'Tout Baccalauréat ou équivalent, toutes séries.',
    tuitionSummary: TERTIAIRE_LICENCE_TUITION,
    accreditation:
      'Système LMD (MESRS / CAMES) · Appui à la création d’entreprise et certification ICDL',
    campusesNote:
      'Filière enseignée sur les campus du réseau HECM et accessible via hecm-elearning.net.',
    imageSrc: '/assets/formations/licence-egp.jpg',
    altText: 'Équipe d’entrepreneurs collaborant autour d’un plan d’affaires et d’un projet',
    imageCaption: 'Création d’entreprise, montage de business plans et pilotage de projets.',
    excerpt:
      'Structurer des plans d’affaires viables, monter des dossiers de financement et piloter des projets économiques ou associatifs.',
    overview: [
      'La Licence Entrepreneuriat et Gestion des Projets (EGP) s’adresse aux futurs dirigeants de PME, porteurs de projets innovants et cadres appelés à déployer des programmes de développement ou d’investissement.',
      'Les apprenants acquièrent une méthode complète couvrant l’identification d’opportunités, l’étude de faisabilité technique et financière, la rédaction de business plans bancables, la planification des ressources et le suivi-évaluation.',
      'Le cursus stimule l’esprit d’initiative par des ateliers pratiques de création d’entreprise et de gestion de projets au service du tissu économique béninois.',
    ],
    curriculumPillars: [
      {
        title: 'Création d’Entreprise & Modèle Économique',
        topics: [
          'Idéation, étude de marché et proposition de valeur',
          'Structuration juridique (OHADA) et formalités d’entreprise au Bénin',
          'Élaboration de business plan et recherche de financements',
        ],
      },
      {
        title: 'Ingénierie & Pilotage de Projets',
        topics: [
          'Cadre logique, découpage WBS, planification Gantt et chemin critique',
          'Budgétisation, gestion des risques et passation des marchés',
          'Suivi-évaluation (M&E) et indicateurs de performance',
        ],
      },
      {
        title: 'Leadership & Gestion Opérationnelle',
        topics: [
          'Pilotage financier des TPE/PME et gestion de trésorerie',
          'Animation d’équipes projet et communication avec les bailleurs',
          'Pratique des outils numériques de gestion et certification ICDL',
        ],
      },
    ],
    debouches: [
      'Assistant(e) ou chargé(e) de suivi-évaluation et gestion de projets (ONG, programmes publics, entreprises)',
      'Créateur(trice) et gérant(e) de PME / start-up',
      'Consultant(e) junior en montage de business plans et création d’entreprise',
      'Poursuite en Master Management des Projets à HECM',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-th',
    code: 'TH',
    title: 'Tourisme et Hôtellerie',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Services & Tourisme',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour) et immersion métier',
    prerequisites: 'Tout Baccalauréat ou équivalent, toutes séries.',
    tuitionSummary: TERTIAIRE_LICENCE_TUITION,
    accreditation:
      'Système LMD (MESRS / CAMES) · En phase avec l’essor touristique, mémoriel et hôtelier du Bénin',
    campusesNote:
      'Filière proposée notamment sur les campus de Cotonou / Calavi et Porto-Novo selon ouverture annuelle.',
    imageSrc: '/assets/formations/licence-th.jpg',
    altText: 'Complexe hôtelier haut de gamme illustrant la Licence Tourisme et Hôtellerie',
    imageCaption: 'Management hôtelier, ingénierie touristique et accueil international.',
    excerpt:
      'Gérer l’hébergement et la restauration, concevoir des offres touristiques culturelles et piloter des agences de voyages.',
    overview: [
      'Alors que le Bénin investit massivement dans le tourisme culturel, balnéaire et d’affaires, la Licence Tourisme et Hôtellerie (TH) forme des managers polyvalents capables d’élever les standards d’accueil et d’exploitation.',
      'La formation allie gestion hôtelière (réception, housekeeping, restauration, yield management), billetterie aérienne et montage de circuits touristiques patrimoniaux et écotouristiques.',
      'La pratique des langues étrangères appliquées, l’accueil protocolaire et les stages en établissements classés préparent directement à l’encadrement opérationnel.',
    ],
    curriculumPillars: [
      {
        title: 'Management Hôtelier & Restauration',
        topics: [
          'Gestion de l’hébergement, réception et gouvernance des étages',
          'Économie de la restauration, achats restauration (F&B) et normes d’hygiène',
          'Comptabilité hôtelière et tarification dynamique',
        ],
      },
      {
        title: 'Ingénierie Touristique & Voyages',
        topics: [
          'Patrimoine culturel, géographie touristique et circuits du Bénin',
          'Fonctionnement des agences de voyages et billetterie',
          'Organisation de séminaires, congrès et tourisme d’affaires (MICE)',
        ],
      },
      {
        title: 'Accueil, Langues & Digital',
        topics: [
          'Communication professionnelle en français et anglais du tourisme',
          'Marketing digital de destination et e-réputation hôtelière',
          'Qualité de service et gestion de la relation client internationale',
        ],
      },
    ],
    debouches: [
      'Assistant(e) de direction ou chef(fe) de réception en hôtel',
      'Conseiller(ère) en voyages, billettiste ou forfaitiste en agence',
      'Chargé(e) de développement touristique, guide-coordinateur ou événementiel',
      'Responsable accueil et services généraux dans les institutions',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-jl',
    code: 'JL',
    title: 'Journalisme (Presse écrite, Radio & Télévision)',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Commerce & Communication',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel avec ateliers rédactionnels et audiovisuels',
    prerequisites:
      'Tout Baccalauréat ou équivalent, toutes séries (bonne maîtrise écrite et orale du français).',
    tuitionSummary: TERTIAIRE_LICENCE_TUITION,
    accreditation:
      'Système LMD (MESRS / CAMES) · Déontologie de l’information et outils numériques certifiés ICDL',
    campusesNote:
      'Filière dispensée sur les campus habilités de Cotonou / Abomey-Calavi selon effectifs annuels.',
    imageSrc: '/assets/formations/licence-jl.jpg',
    altText: 'Studio de journalisme et diffusion audiovisuelle pour la Licence Journalisme',
    imageCaption: 'Enquête journalistique, presse écrite, radio, télévision et médias web.',
    excerpt:
      'Enquêter, vérifier les faits, rédiger pour la presse écrite et web et produire des reportages radio et télévision.',
    overview: [
      'La Licence Journalisme (JL) de HECM forme des journalistes polyvalents dotés d’une solide culture générale, de la rigueur de vérification des faits et d’une pratique multimédia adaptée aux rédactions contemporaines.',
      'De la presse écrite et numérique au reportage radio et télévision, les étudiantes et étudiants travaillent l’interview, le secrétariat de rédaction, le montage audiovisuel et le droit et la déontologie des médias au Bénin.',
      'Les stages obligatoires dans les rédactions partenaires et médias audiovisuels préparent une intégration directe sur le terrain.',
    ],
    curriculumPillars: [
      {
        title: 'Enquête, Rédaction & Déontologie',
        topics: [
          'Genres journalistiques (brève, reportage, portrait, enquête)',
          'Vérification des sources, fact-checking et secrétariat de rédaction',
          'Droit de la presse, régulation (HAAC) et éthique professionnelle',
        ],
      },
      {
        title: 'Radio, Télévision & Multimédia',
        topics: [
          'Écriture radio/TV, pose de voix, présentation et conduite d’interview',
          'Prise de son, cadrage vidéo et montage de reportages',
          'Journalisme mobile (MoJo) et édition pour médias numériques',
        ],
      },
      {
        title: 'Culture Générale & Analyse Sociale',
        topics: [
          'Institutions politiques, économie béninoise et actualité internationale',
          'Communication institutionnelle et relations presse',
          'Anglais des médias et outils bureautiques ICDL',
        ],
      },
    ],
    debouches: [
      'Journaliste reporter d’images ou rédacteur(trice) (presse écrite, radio, TV)',
      'Journaliste web, éditeur de contenus et producteur de podcasts',
      'Animateur(trice) ou présentateur(trice) d’émissions d’information',
      'Attaché(e) de presse ou chargé(e) de relations médias en entreprise/institution',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-ad',
    code: 'AD',
    title: 'Assistant de Direction',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Services & Tourisme',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries G1, A, B, C ou D recommandées).',
    tuitionSummary: TERTIAIRE_LICENCE_TUITION,
    accreditation:
      'Système LMD (MESRS / CAMES) · Filière adossée au centre de certification numérique ICDL de HECM',
    campusesNote:
      'Disponible sur l’ensemble des pôles principaux de HECM au Bénin.',
    imageSrc: '/assets/formations/licence-ad.jpg',
    altText: 'Assistantes de direction travaillant sur dossiers administratifs et ordinateurs en bureau lumineux',
    imageCaption: 'Coordination de direction, rédaction professionnelle et bureautique certifiée ICDL.',
    excerpt:
      'Coordonner l’administration d’une direction générale, maîtriser la rédaction professionnelle, la bureautique ICDL et la gestion des réunions.',
    overview: [
      'Au cœur du fonctionnement quotidien des directions générales, ONG et institutions publiques, la Licence Assistant de Direction (AD) forme des collaborateurs organisés, discrets et maîtrisant les outils bureautiques modernes.',
      'Le cursus combine communication écrite bilingue (français/anglais), organisation d’agendas complexes et de voyages d’affaires, rédaction de procès-verbaux, gestion documentaire et bases comptables et RH.',
      'La validation des modules du passeport de compétences numériques ICDL renforce directement la crédibilité des diplômés auprès des recruteurs.',
    ],
    curriculumPillars: [
      {
        title: 'Organisation & Coordination de Direction',
        topics: [
          'Gestion d’agenda, protocoles d’accueil et organisation de conseils/réunions',
          'Logistique des déplacements et suivi des dossiers stratégiques',
          'Archivage numérique et gestion électronique de documents (GED)',
        ],
      },
      {
        title: 'Rédaction & Communication Professionnelle',
        topics: [
          'Correspondance administrative et commerciale sans faute',
          'Comptes rendus, notes de synthèse et rapports d’activité',
          'Anglais professionnel des affaires et accueil international',
        ],
      },
      {
        title: 'Outils Bureautiques ICDL & Gestion',
        topics: [
          'Maîtrise experte Word, Excel, PowerPoint, Outlook (référentiel ICDL)',
          'Notions de comptabilité courante et suivi administratif RH',
          'Outils collaboratifs et secrétariat à distance',
        ],
      },
    ],
    debouches: [
      'Assistant(e) de direction générale ou de cabinet ministériel',
      'Assistant(e) de gestion, de département ou de coordination de projets',
      'Office manager en PME ou organisation internationale',
      'Secrétaire administratif(ve) principal(e)',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-gi',
    code: 'GI',
    title: 'Génie Informatique',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) avec travaux pratiques sur machine',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries C, D, E ou F2 recommandées ; autres séries acceptées en assumant les prérequis scientifiques et la remise à niveau).',
    tuitionSummary: INDUSTRIELLE_LICENCE_TUITION_35K,
    accreditation:
      'Système LMD (MESRS / CAMES) · Passerelle privilégiée vers le Master GI et la mobilité 1‑2‑1 Chine',
    campusesNote:
      'Salles informatiques équipées sur les campus de Cotonou, Abomey-Calavi, Porto-Novo et antennes habilitées.',
    imageSrc: '/assets/formations/licence-gi.jpg',
    altText: 'Poste de développement logiciel double écran illustrant la Licence Génie Informatique',
    imageCaption: 'Algorithmique, développement web/mobile et administration de bases de données.',
    excerpt:
      'Concevoir, développer et maintenir des applications web, mobiles et des systèmes d’information fiables pour les entreprises.',
    overview: [
      'La Licence Génie Informatique (GI) forme des concepteurs et développeurs logiciels capables de bâtir des solutions numériques robustes répondant aux besoins concrets des banques, PME, start-up et administrations.',
      'Le parcours couvre l’algorithmique et les structures de données, la programmation orientée objet, le développement web et mobile, la modélisation de bases de données relationnelles (SQL) ainsi que les méthodes agiles de conduite de projet.',
      'Cette filière constitue également un socle naturel vers le Master Génie Informatique ou le programme international 1‑2‑1 avec l’Université Polytechnique de Shandong (Chine).',
    ],
    curriculumPillars: [
      {
        title: 'Algorithmique & Développement Logiciel',
        topics: [
          'Algorithmique avancée, structures de données et programmation C/Python/Java',
          'Génie logiciel, modélisation UML et architectures applicatives',
          'Tests unitaires, contrôle de version et qualité du code',
        ],
      },
      {
        title: 'Web, Mobile & Bases de Données',
        topics: [
          'Développement web front-end et back-end (API REST)',
          'Applications mobiles multiplateformes et ergonomie d’interface',
          'Modélisation Merise, SQL avancé et administration de bases de données',
        ],
      },
      {
        title: 'Systèmes & Conduite de Projets SI',
        topics: [
          'Systèmes d’exploitation Linux/Windows et notions de cloud',
          'Sécurité applicative de base et protection des données',
          'Projet tutoré annuel et stage de génie logiciel en entreprise',
        ],
      },
    ],
    debouches: [
      'Développeur(euse) web full-stack ou d’applications mobiles',
      'Analyste-programmeur(euse) et concepteur(trice) de logiciels métiers',
      'Administrateur(trice) de bases de données et systèmes d’information',
      'Poursuite en Master Génie Informatique ou mobilité internationale 1‑2‑1',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-rit',
    code: 'RIT',
    title: 'Réseaux Informatiques et Télécommunications',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) avec ateliers réseaux',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries C, D, E ou F2 recommandées ; autres séries acceptées en assumant les prérequis scientifiques et la charge supplémentaire).',
    tuitionSummary: INDUSTRIELLE_LICENCE_TUITION_35K,
    accreditation:
      'Système LMD (MESRS / CAMES) · Centre de test ICDL et infrastructures pratiques dédiées',
    campusesNote:
      'Filière dispensée sur les principaux campus équipés (Cotonou, Abomey-Calavi, Porto-Novo et pôles régionaux habilités).',
    imageSrc: '/assets/formations/licence-rit.jpg',
    altText: 'Technicien effectuant le raccordement de câbles à fibre optique dans une armoire télécoms',
    imageCaption: 'Routage, commutation, liaisons fibre optique et administration systèmes.',
    excerpt:
      'Déployer, administrer et sécuriser les infrastructures réseaux d’entreprise, les serveurs et les équipements télécoms.',
    overview: [
      'Face à l’expansion des réseaux d’entreprise, des opérateurs télécoms et des services cloud en Afrique de l’Ouest, la Licence Réseaux Informatiques et Télécommunications (RIT) forme des spécialistes d’infrastructure fiables.',
      'Les apprenants y travaillent le routage et la commutation, l’administration de serveurs Linux et Windows, les liaisons fibre/sans-fil, la téléphonie sur IP et les fondamentaux de la cybersécurité opérationnelle.',
      'Les travaux pratiques sur équipements et simulations réseaux, suivis d’un stage de L3, rendent les diplômés directement opérationnels en DSI ou chez les intégrateurs télécoms.',
    ],
    curriculumPillars: [
      {
        title: 'Architecture & Protocoles Réseaux',
        topics: [
          'Modèle OSI/TCP-IP, adressage IPv4/IPv6 et planification LAN/WAN',
          'Configuration de commutateurs, VLAN, routage statique et dynamique',
          'Réseaux sans fil professionnels et interconnexion de sites (VPN)',
        ],
      },
      {
        title: 'Télécommunications & Transmission',
        topics: [
          'Supports de transmission (cuivre, fibre optique, faisceaux hertziens)',
          'Réseaux mobiles cellulaires, VoIP et services convergents',
          'Maintenance et supervision d’équipements télécoms',
        ],
      },
      {
        title: 'Administration Systèmes & Sécurité',
        topics: [
          'Administration Windows Server, Active Directory et services Linux',
          'Pare-feu, durcissement réseau, sauvegarde et continuité d’activité',
          'Support technique N2/N3 et gestion de parc informatique',
        ],
      },
    ],
    debouches: [
      'Administrateur(trice) réseaux et systèmes informatiques',
      'Technicien(ne) supérieur(e) en télécommunications et fibre optique',
      'Chargé(e) d’exploitation et de maintenance du parc informatique',
      'Assistant(e) en sécurité des réseaux et infrastructures cloud',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'licence-cqga',
    code: 'CQGA',
    title: 'Contrôle Qualité et Génie Agroalimentaire (CQ / GA)',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel avec travaux pratiques en laboratoire scientifique',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries scientifiques C ou D recommandées ; autres séries acceptées en assumant les prérequis scientifiques manquants).',
    tuitionSummary: INDUSTRIELLE_LICENCE_TUITION_35K,
    accreditation:
      'Système LMD (MESRS / CAMES) · Filière adossée au laboratoire d’analyses des eaux LACQE inauguré fin 2025',
    campusesNote:
      'Filière dispensée sur les pôles équipés de laboratoires scientifiques (Cotonou / Abomey-Calavi).',
    imageSrc: '/assets/formations/licence-cqga.jpg',
    altText: 'Microbiologiste effectuant une analyse de contrôle qualité alimentaire sous hotte de laboratoire',
    imageCaption: 'Contrôle microbiologique, analyses physico-chimiques et normes HACCP / ISO 22000.',
    excerpt:
      'Garantir la sécurité sanitaire des aliments, maîtriser les procédés de transformation et piloter le contrôle qualité en laboratoire.',
    overview: [
      'Soutenue par l’inauguration du laboratoire d’analyses des eaux LACQE fin 2025, la Licence Contrôle Qualité et Génie Agroalimentaire (CQGA) répond à l’industrialisation croissante des filières agricoles et agroalimentaires au Bénin.',
      'Le cursus associe biochimie, microbiologie alimentaire, génie des procédés de conservation et transformation, analyse physico-chimique des eaux et denrées, ainsi que les référentiels qualité ISO et HACCP.',
      'Les travaux pratiques en laboratoire et les stages en unités agro-industrielles préparent aux postes stratégiques de contrôle qualité, d’hygiène et de sécurité sanitaire.',
    ],
    curriculumPillars: [
      {
        title: 'Sciences des Aliments & Microbiologie',
        topics: [
          'Biochimie alimentaire, enzymologie et nutrition',
          'Microbiologie générale, alimentaire et recherche de germes pathogènes',
          'Analyses physico-chimiques des matières premières et des eaux (LACQE)',
        ],
      },
      {
        title: 'Génie des Procédés & Transformation',
        topics: [
          'Procédés thermiques, séchage, fermentation et conservation',
          'Conditionnement, emballage et durée de vie des produits',
          'Valorisation industrielle des filières locales (ananas, anacarde, céréales)',
        ],
      },
      {
        title: 'Qualité, Normes HACCP & HSE',
        topics: [
          'Démarche HACCP, traçabilité et bonnes pratiques d’hygiène (BPH/BPF)',
          'Systèmes de management de la qualité (ISO 9001, ISO 22000)',
          'Audit sanitaire et hygiène-sécurité-environnement en usine',
        ],
      },
    ],
    debouches: [
      'Responsable ou technicien(ne) contrôle qualité en industrie agroalimentaire',
      'Technicien(ne) d’analyse physico-chimique et microbiologique en laboratoire',
      'Animateur(trice) Hygiène, Sécurité et Environnement (HSE / QHSE)',
      'Assistant(e) production et transformation agro-industrielle',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM & Laboratoire LACQE',
  },
  {
    slug: 'licence-ab',
    code: 'AB',
    title: 'Analyses Biomédicales',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel avec travaux pratiques de biologie médicale et stages hospitaliers',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries scientifiques C ou D recommandées ; autres séries acceptées en assumant les prérequis scientifiques manquants).',
    tuitionSummary:
      'Droit d’inscription 65 000 F CFA · Scolarité industrielle L1/L2 : 440 000 F (jour) ou 395 000 F (soir) ; L3 : 670 000 F (anciens) ou 770 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Appui des équipements analytiques du laboratoire LACQE',
    campusesNote:
      'Filière dispensée sur les campus habilités dotés de plateaux techniques scientifiques.',
    imageSrc: '/assets/formations/licence-ab.jpg',
    altText: 'Laboratoire d’analyses de biologie médicale et équipements d’hématologie clinique',
    imageCaption: 'Hématologie, biochimie clinique, parasitologie et contrôle qualité biologique.',
    excerpt:
      'Réaliser des examens d’hématologie, de biochimie clinique, de parasitologie et de microbiologie avec rigueur diagnostique.',
    overview: [
      'La Licence Analyses Biomédicales (AB) prépare des techniciens supérieurs de laboratoire rigoureux, essentiels à la fiabilité du diagnostic médical dans les hôpitaux, cliniques privées et laboratoires d’analyses biologiques.',
      'Les enseignements couvrent l’hématologie, la biochimie clinique, la bactériologie, la virologie, la parasitologie-mycologie et l’immunologie, adossés à des protocoles stricts d’assurance qualité et de biosécurité.',
      'Des séances intensives de laboratoire — renforcées par les infrastructures analytiques de l’école dont le pôle LACQE — et des stages en structures sanitaires forment à la maîtrise des automates comme des techniques manuelles de référence.',
    ],
    curriculumPillars: [
      {
        title: 'Biologie Clinique & Hématologie',
        topics: [
          'Prélèvements biologiques, gestion pré-analytique et biosécurité',
          'Hématologie cellulaire, hémostase et immuno-hématologie',
          'Biochimie clinique (glycémie, bilans rénaux, hépatiques, lipidiques)',
        ],
      },
      {
        title: 'Microbiologie & Parasitologie Médicale',
        topics: [
          'Bactériologie clinique, isolement et antibiogramme',
          'Parasitologie et mycologie des pathologies tropicales',
          'Immunologie, sérologie infectieuse et virologie de base',
        ],
      },
      {
        title: 'Qualité, Métrologie & Stage Hospitalier',
        topics: [
          'Maintenance de premier niveau et calibration des équipements de labo',
          'Contrôle qualité interne/externe et validation technique des résultats',
          'Immersion clinique prolongée en laboratoire d’analyses médicales',
        ],
      },
    ],
    debouches: [
      'Technicien(ne) supérieur(e) en laboratoire d’analyses biomédicales',
      'Collaborateur(trice) technique en centre hospitalier ou clinique',
      'Assistant(e) de recherche en santé publique ou biologie appliquée',
      'Délégué(e) technico-commercial en réactifs et équipements médicaux',
    ],
    requiredDocuments: LICENCE_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },

];

const BASE_MASTERS: FormationTrack[] = [
  // ======================== MASTERS PROFESSIONNELS ========================
  {
    slug: 'master-audit-controle-gestion',
    code: 'M‑ACG',
    title: 'Master Audit et Contrôle de Gestion',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir adaptés aux actifs) ou e-learning',
    prerequisites:
      'Licence (BAC+3) en Finance-Comptabilité-Audit, Économie, Gestion ou diplôme équivalent ; accès direct M2 sur dossier avec M1 validé.',
    tuitionSummary: MASTER_OFFICIAL_TUITION_35K,
    accreditation:
      'Système LMD (MESRS / CAMES) · Encadrement par des docteurs permanents et des experts-comptables praticiens',
    campusesNote:
      'Cours du soir sur Cotonou (Jéricho, Akpakpa), Abomey-Calavi, Porto-Novo et pôles régionaux, plus formule à distance.',
    imageSrc: '/assets/formations/master-audit-controle-gestion.jpg',
    altText: 'Tableaux analytiques et poste financier illustrant le Master Audit et Contrôle de Gestion',
    imageCaption: 'Normes ISA, consolidation des comptes SYSCOHADA/IFRS et pilotage de la performance.',
    excerpt:
      'Piloter l’audit légal et interne, structurer le contrôle de gestion stratégique et fiabiliser l’information financière des groupes.',
    overview: [
      'Conçu pour former de futurs directeurs administratifs et financiers, auditeurs seniors et contrôleurs de gestion, le Master Audit et Contrôle de Gestion approfondit l’analyse des risques, la consolidation comptable et le pilotage de la performance.',
      'Les séminaires sont assurés conjointement par des docteurs permanents et des professionnels en exercice, avec un format en cours du soir et en ligne compatible avec une activité salariée.',
      'Le parcours s’achève par la rédaction et la soutenance d’un mémoire professionnel appliqué à une problématique réelle d’entreprise ou de cabinet.',
    ],
    curriculumPillars: [
      {
        title: 'Audit Légal, Interne & Gestion des Risques',
        topics: [
          'Normes internationales d’audit (ISA) et commissariat aux comptes',
          'Audit interne opérationnel, cartographie des risques et conformité',
          'Audit des systèmes d’information comptables et fiscaux',
        ],
      },
      {
        title: 'Comptabilité Approfondie & Consolidation',
        topics: [
          'Comptabilité des groupes et consolidation (SYSCOHADA & normes IFRS)',
          'Ingénierie financière, évaluation d’entreprise et fusions-acquisitions',
          'Gestion fiscale approfondie des sociétés',
        ],
      },
      {
        title: 'Contrôle de Gestion Stratégique',
        topics: [
          'Contrôle budgétaire avancé, prix de cession interne et indicateurs de performance (KPI)',
          'Tableaux de bord prospectifs (Balanced Scorecard) et BI financière',
          'Méthodologie de recherche et mémoire de fin d’études',
        ],
      },
    ],
    debouches: [
      'Auditeur(trice) financier(ère) ou auditeur(trice) interne senior',
      'Contrôleur(euse) de gestion industriel, commercial ou groupe',
      'Directeur(trice) administratif(ve) et financier(ère) (DAF) ou chef comptable',
      'Consultant(e) en organisation financière et gouvernance',
    ],
    requiredDocuments: MASTER_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'master-marketing-publicite',
    code: 'M‑MSP',
    title: 'Master Marketing Stratégique et Publicité',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Commerce & Communication',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Marketing, Communication, Commerce, Gestion ou diplôme équivalent.',
    tuitionSummary: MASTER_OFFICIAL_TUITION_35K,
    accreditation:
      'Système LMD (MESRS / CAMES) · Études de cas marchés UEMOA et réseau d’entreprises CCIB',
    campusesNote:
      'Parcours organisé sur les pôles principaux du réseau HECM et accessible à distance.',
    imageSrc: '/assets/formations/master-marketing-publicite.jpg',
    altText: 'Panneaux publicitaires urbains illustrant le Master Marketing Stratégique et Publicité',
    imageCaption: 'Stratégie de marque, campagnes publicitaires omnicanales et direction marketing.',
    excerpt:
      'Élaborer des stratégies marketing omnicanales, piloter la marque et concevoir des campagnes publicitaires à fort retour sur investissement.',
    overview: [
      'Le Master Marketing Stratégique et Publicité prépare aux fonctions d’encadrement marketing, de direction de marque et de conseil publicitaire dans des environnements concurrentiels ouest-africains et internationaux.',
      'Le programme met l’accent sur la décision stratégique : analyse concurrentielle, architecture de marque, média-planning multicanal, marketing digital orienté acquisition et mesure précise du ROI.',
      'Les ateliers en mode agence et le mémoire professionnel ancrent chaque étudiant dans des problématiques réelles d’annonceurs, de télécoms, de biens de consommation ou de services.',
    ],
    curriculumPillars: [
      {
        title: 'Stratégie Marketing & Portefeuille de Marques',
        topics: [
          'Diagnostic stratégique, gestion de portefeuille produits et innovation',
          'Brand management, capital marque et positionnement premium',
          'Marketing international et expansion sous-régionale (UEMOA/CEDEAO)',
        ],
      },
      {
        title: 'Publicité, Création & Média-Planning',
        topics: [
          'Stratégie de création publicitaire, stratégie créative (copy-strategy) et direction artistique',
          'Média-planning TV, radio, affichage, presse et digital',
          'Communication de crise et relations publiques institutionnelles',
        ],
      },
      {
        title: 'Marketing Digital, Data & Direction Commerciale',
        topics: [
          'Marketing d’acquisition, CRM avancé et analyse de conversion',
          'Pilotage de la force de vente et négociation grands comptes',
          'Mémoire professionnel et soutenance devant jury mixte',
        ],
      },
    ],
    debouches: [
      'Directeur(trice) ou responsable marketing',
      'Chef de marque (Brand Manager) ou chef de publicité en agence',
      'Responsable communication corporate et stratégie digitale',
      'Directeur(trice) du développement commercial',
    ],
    requiredDocuments: MASTER_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'master-management-projets',
    code: 'M‑MP',
    title: 'Master Management des Projets',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Gestion, Économie, Sciences sociales, Ingénierie ou diplôme équivalent.',
    tuitionSummary: MASTER_OFFICIAL_TUITION_35K,
    accreditation:
      'Système LMD (MESRS / CAMES) · Aligné sur les standards internationaux de gestion de projets et programmes',
    campusesNote:
      'Parcours proposé en cours du soir sur nos principaux campus et à distance sur hecm-elearning.net.',
    imageSrc: '/assets/formations/master-management-projets.jpg',
    altText: 'Équipe dirigeante réunie en conférence pour piloter un projet stratégique',
    imageCaption: 'Ingénierie financière, gestion axée sur les résultats (GAR) et suivi-évaluation.',
    excerpt:
      'Concevoir, financer, diriger et évaluer des projets complexes publics, privés ou de coopération internationale.',
    overview: [
      'Très recherché par les ONG, bailleurs de fonds, agences gouvernementales et grandes entreprises, le Master Management des Projets forme des chefs de projets et directeurs de programmes dotés d’une solide vision stratégique et financière.',
      'Les séminaires approfondissent l’ingénierie financière des projets, la passation des marchés publics et internationaux, les référentiels de pilotage, le suivi-évaluation axé sur les résultats (GAR) et la conduite du changement.',
      'Ouvert aux jeunes diplômés comme aux cadres en activité grâce aux horaires du soir et au e-learning, le cursus aboutit à un mémoire opérationnel.',
    ],
    curriculumPillars: [
      {
        title: 'Conception & Montage Financier',
        topics: [
          'Analyse des besoins, cadre logique avancé et théorie du changement',
          'Évaluation économique et financière de projets (VAN, TRI, sensibilité)',
          'Mobilisation de financements, PPP et bailleurs internationaux',
        ],
      },
      {
        title: 'Pilotage, Marchés & Risques',
        topics: [
          'Planification complexe, maîtrise des coûts et gestion des risques',
          'Passation des marchés publics et procédures des bailleurs',
          'Management d’équipes multidisciplinaires et résolution de conflits',
        ],
      },
      {
        title: 'Suivi-Évaluation & Impact',
        topics: [
          'Systèmes de suivi-évaluation (M&E), audits techniques et redevabilité',
          'Gestion Axée sur les Résultats (GAR) et évaluation d’impact',
          'Mémoire professionnel appliqué',
        ],
      },
    ],
    debouches: [
      'Chef(fe) de projet ou coordinateur(trice) de programme (ONG, institutions, privé)',
      'Spécialiste en suivi-évaluation (M&E) et qualité des programmes',
      'Consultant(e) en ingénierie, montage et audit de projets',
      'Responsable passation des marchés ou PMO en grande entreprise',
    ],
    requiredDocuments: MASTER_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'master-grh',
    code: 'M‑GRH',
    title: 'Master Administration et Gestion des Ressources Humaines',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en GRH, Droit, Sciences sociales, Gestion ou expérience professionnelle équivalente.',
    tuitionSummary: MASTER_OFFICIAL_TUITION_35K,
    accreditation:
      'Système LMD (MESRS / CAMES) · Réseau employeurs CCIB et encadrement par docteurs permanents',
    campusesNote:
      'Disponible en cours du soir et sur la plateforme officielle e-learning.',
    imageSrc: '/assets/formations/master-grh.jpg',
    altText: 'Atelier collaboratif de cadres et professionnels travaillant sur ordinateurs portables',
    imageCaption: 'Politique sociale, négociation collective, SIRH et gestion des talents.',
    excerpt:
      'Définir la politique sociale, piloter la performance humaine, négocier le dialogue social et conduire le changement organisationnel.',
    overview: [
      'Le Master Administration et Gestion des Ressources Humaines prépare des cadres dirigeants capables de transformer la fonction RH en levier stratégique de compétitivité et de stabilité sociale.',
      'Il approfondit la politique de rémunération et d’avantages sociaux, l’audit social, le droit social comparé dans l’espace OHADA, la gestion des talents et des carrières ainsi que l’accompagnement des transformations numériques et organisationnelles.',
      'Les séminaires favorisent le partage d’expériences entre cadres déjà en poste et nouveaux diplômés de Licence.',
    ],
    curriculumPillars: [
      {
        title: 'Stratégie RH & Conduite du Changement',
        topics: [
          'Alignement de la stratégie RH sur le projet d’entreprise',
          'Gestion des talents, plans de succession et GPEC avancée',
          'Conduite du changement et management interculturel',
        ],
      },
      {
        title: 'Politique Salariale, SIRH & Audit Social',
        topics: [
          'Ingénierie des rémunérations, rétribution globale et masse salariale',
          'Audit social, bilan social et indicateurs de performance RH',
          'Digitalisation des processus RH et pilotage SIRH',
        ],
      },
      {
        title: 'Droit Social & Négociation Collective',
        topics: [
          'Contentieux prud’homal et droit social OHADA / Bénin approfondi',
          'Dialogue social, négociation syndicale et prévention des crises',
          'Mémoire professionnel en entreprise',
        ],
      },
    ],
    debouches: [
      'Directeur(trice) ou responsable des ressources humaines (DRH / RRH)',
      'Responsable développement RH, formation et gestion des talents',
      'Consultant(e) en organisation, audit social et conduite du changement',
      'Responsable rémunération, paie complexe et relations sociales',
    ],
    requiredDocuments: MASTER_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'master-banque-assurance',
    code: 'M‑BA',
    title: 'Master Banque et Assurance',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Banque-Finance-Assurance, Finance-Comptabilité, Économie ou gestion.',
    tuitionSummary: MASTER_OFFICIAL_TUITION_35K,
    accreditation:
      'Système LMD (MESRS / CAMES) · Adossé aux standards prudentiels BCEAO / CIMA',
    campusesNote:
      'Cours du soir sur Cotonou / Abomey-Calavi / Porto-Novo et accès e-learning.',
    imageSrc: '/assets/formations/master-banque-assurance.jpg',
    altText: 'Siège de la Banque Africaine de Développement illustrant la haute finance et l’assurance en Afrique de l’Ouest',
    imageCaption: 'Corporate banking, risques prudentiels BCEAO/Bâle III et actuariat CIMA.',
    excerpt:
      'Maîtriser le pilotage des risques bancaires et assurantiels, les marchés de capitaux UMOA et le financement des grandes entreprises.',
    overview: [
      'Destiné aux futurs cadres supérieurs du secteur bancaire, de la microfinance et de l’assurance, le Master Banque et Assurance met l’accent sur la rentabilité ajustée au risque et la réglementation financière régionale.',
      'Le cursus couvre le corporate banking et le financement structuré, la gestion actif-passif (ALM), la conformité prudentielle Bâle II/III appliquée par la BCEAO, l’actuariat de gestion et le pilotage technique des portefeuilles d’assurance.',
      'Adapté aux professionnels grâce aux cours du soir et à distance, il permet d’accélérer l’accès aux postes d’encadrement et de direction d’agence.',
    ],
    curriculumPillars: [
      {
        title: 'Ingénierie Bancaire & Financements',
        topics: [
          'Financement des grandes entreprises, syndication et trade finance',
          'Marchés financiers de l’UMOA (BRVM), gestion d’actifs et trésorerie',
          'Gestion actif-passif (ALM) et rentabilité bancaire',
        ],
      },
      {
        title: 'Risques Prudentiels & Conformité',
        topics: [
          'Régulation bancaire BCEAO, ratios prudentiels et Bâle II/III',
          'Modélisation du risque de crédit, de marché et opérationnel',
          'Conformité réglementaire, contrôle interne bancaire et LCB-FT',
        ],
      },
      {
        title: 'Management Technique de l’Assurance',
        topics: [
          'Solvabilité des compagnies d’assurance et provisions techniques (CIMA)',
          'Réassurance, gestion des grands risques industriels et assurance vie',
          'Mémoire de spécialité financière',
        ],
      },
    ],
    debouches: [
      'Directeur(trice) d’agence bancaire ou chargé(e) d’affaires corporate',
      'Gestionnaire des risques (Risk Manager) ou analyste conformité',
      'Responsable technique / sinistres ou inspecteur en compagnie d’assurance',
      'Cadre dirigeant en institution de microfinance (SFD)',
    ],
    requiredDocuments: MASTER_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'master-fiscalite',
    code: 'M‑FISC',
    title: 'Master Fiscalité',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Droit, Finance-Comptabilité-Audit, Économie ou Sciences de gestion.',
    tuitionSummary: MASTER_OFFICIAL_TUITION_35K,
    accreditation:
      'Système LMD (MESRS / CAMES) · Encadrement par docteurs et praticiens fiscalistes',
    campusesNote:
      'Disponible en cours du soir et à distance via hecm-elearning.net.',
    imageSrc: '/assets/formations/master-fiscalite.jpg',
    altText: 'Conseil fiscal et analyse des dossiers d’imposition des sociétés',
    imageCaption: 'Fiscalité des groupes, directives UEMOA, prix de transfert et contentieux fiscal.',
    excerpt:
      'Sécuriser la conformité fiscale des entreprises, optimiser les choix juridiques et accompagner les contrôles et contentieux fiscaux.',
    overview: [
      'Le Master Fiscalité forme des juristes-fiscalistes et cadres financiers de haut niveau maîtrisant les subtilités du Code général des impôts du Bénin, les directives fiscales de l’UEMOA et la fiscalité internationale.',
      'Les séminaires étudient la fiscalité des groupes et des restructurations, les prix de transfert, la fiscalité douanière, les procédures de vérification fiscale ainsi que l’audit fiscal préventif.',
      'Cette spécialité constitue un atout déterminant pour les cabinets de conseil fiscal, les directions juridiques et financières ainsi que les administrations économiques.',
    ],
    curriculumPillars: [
      {
        title: 'Fiscalité des Entreprises & des Groupes',
        topics: [
          'Impôt sur les sociétés, TVA et fiscalité locale au Bénin',
          'Fiscalité des restructurations, holdings et opérations financières',
          'Audit fiscal préventif et revue de conformité comptable',
        ],
      },
      {
        title: 'Fiscalité Internationale & Douane',
        topics: [
          'Directives fiscales UEMOA/CEDEAO et conventions de non-double imposition',
          'Prix de transfert, établissements stables et fiscalité du numérique',
          'Régimes douaniers, exonérations et fiscalité des investissements',
        ],
      },
      {
        title: 'Contrôle & Contentieux Fiscal',
        topics: [
          'Procédures de contrôle sur pièces et vérification générale de comptabilité',
          'Réclamations contentieuses, recours gracieux et défense du contribuable',
          'Mémoire professionnel en droit ou gestion fiscale',
        ],
      },
    ],
    debouches: [
      'Fiscaliste d’entreprise au sein d’une direction financière ou juridique',
      'Conseil fiscal junior ou senior en cabinet spécialisé',
      'Auditeur(trice) fiscal(e) et expert(e) en conformité réglementaire',
      'Cadre d’administration fiscale ou financière',
    ],
    requiredDocuments: MASTER_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },
  {
    slug: 'master-genie-informatique',
    code: 'M‑GI',
    title: 'Master Génie Informatique',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) avec projets d’architecture et recherche appliquée',
    prerequisites:
      'Licence (BAC+3) en Génie Informatique, Réseaux-Télécoms, Mathématiques appliquées ou diplôme d’ingénieur/bachelor équivalent.',
    tuitionSummary: MASTER_OFFICIAL_TUITION_35K,
    accreditation:
      'Système LMD (MESRS / CAMES) · Encadrement doctoral et synergies avec les filières numériques',
    campusesNote:
      'Parcours dispensé sur les pôles techniques de Cotonou / Abomey-Calavi avec laboratoires informatiques.',
    imageSrc: '/assets/formations/master-genie-informatique.jpg',
    altText: 'Baies de serveurs haute performance en data center pour le Master Génie Informatique',
    imageCaption: 'Architectures distribuées, cloud computing, cybersécurité SI et science des données.',
    excerpt:
      'Concevoir des architectures logicielles distribuées, piloter la sécurité des systèmes d’information et diriger des projets numériques complexes.',
    overview: [
      'Dans la continuité de la Licence Génie Informatique ou Réseaux et Télécommunications, le Master Génie Informatique forme des architectes logiciels, chefs de projets SI et experts en systèmes capables de conduire la transformation numérique des organisations.',
      'Le programme approfondit l’ingénierie des systèmes distribués et du cloud, la sécurité des infrastructures et des données, l’intelligence décisionnelle et la science des données ainsi que la gouvernance des projets numériques.',
      'Encadrés par des enseignants-chercheurs et directeurs de systèmes d’information, les étudiants conduisent des projets d’envergure jusqu’à la soutenance du mémoire de Master.',
    ],
    curriculumPillars: [
      {
        title: 'Architecture Logicielle & Cloud',
        topics: [
          'Microservices, systèmes distribués et intégration continue (DevOps)',
          'Virtualisation, conteneurisation et architectures cloud hybrides',
          'Qualité logicielle, performance et tolérance aux pannes',
        ],
      },
      {
        title: 'Data, Décisionnel & Systèmes Intelligents',
        topics: [
          'Entrepôts de données, Business Intelligence et modélisation analytique',
          'Apprentissage statistique appliqué aux données d’entreprise',
          'Bases de données avancées et traitement à grande échelle',
        ],
      },
      {
        title: 'Cybersécurité & Gouvernance des SI',
        topics: [
          'Audit de sécurité des SI, cryptographie appliquée et gestion des incidents',
          'Urbanisation du système d’information et direction de projet agile',
          'Mémoire d’ingénierie et recherche appliquée',
        ],
      },
    ],
    debouches: [
      'Ingénieur(e) architecte logiciel ou développeur(euse) senior full-stack',
      'Chef(fe) de projet informatique / Product Owner / Scrum Master',
      'Responsable sécurité des systèmes d’information (RSSI) ou administrateur cloud',
      'Ingénieur(e) data / BI ou consultant(e) en transformation numérique',
    ],
    requiredDocuments: MASTER_DOSSIER,
    sourceLabel: 'Référentiel académique HECM · hecm-afrique.net',
  },

];

const SPECIAL_TRACKS: FormationTrack[] = [
  // ======================== 2 DISPOSITIFS MOBILITÉ & DISTANCE ========================
  {
    slug: 'mobilite-shandong-1-2-1',
    code: '1‑2‑1',
    title: 'Mobilité Internationale HECM × Chine (Formule 1‑2‑1)',
    cycle: 'Mobilité & E-learning',
    enrolCycleId: 'toutes',
    domain: 'Mobilité & Distance',
    tuitionCategory: 'special',
    duration: '1 an au Bénin + 2 ans en Chine',
    schedule: 'Temps plein présentiel · Cotonou puis Shandong (Chine)',
    prerequisites:
      'Baccalauréat (séries scientifiques/techniques recommandées pour robotique & informatique) et sélection académique.',
    tuitionSummary:
      'Conditions académiques, linguistiques et financières détaillées auprès du siège social (Vons ORCA Deco Jéricho, 01 BP 3842 Cotonou).',
    accreditation:
      'Partenariat officiel HECM — Université Polytechnique de Shandong (Chine) · Première cohorte partie fin août 2026',
    campusesNote:
      'Première année préparatoire coordonnée au siège HECM (Cotonou), suivie de deux années sur le campus partenaire en Chine.',
    imageSrc: '/assets/passeport/etape-03-mobilite.jpg',
    altText: 'Cohorte de six étudiants béninois de HECM sélectionnés pour le programme 1-2-1 vers la Chine',
    imageCaption: 'Première cohorte HECM (6 étudiants) sélectionnée pour l’Université Polytechnique de Shandong (août 2026).',
    excerpt:
      'Démarrer ses fondamentaux scientifiques et linguistiques à Cotonou avant deux années immersives de robotique et d’informatique en Chine.',
    overview: [
      'Fruit du partenariat conclu entre HECM — École Leader et l’Université Polytechnique de Shandong en Chine, la formule 1‑2‑1 concrétise l’engagement fondateur de l’école : commencer au Bénin et poursuivre à l’international.',
      'La première année se déroule au Bénin pour consolider les fondamentaux en mathématiques, informatique et technologie tout en intégrant une préparation linguistique intensive en chinois et en anglais académique.',
      'Les deux années suivantes s’effectuent en Chine au sein des départements d’informatique et de robotique avant l’obtention du diplôme. La première cohorte de six étudiants béninois a pris le départ fin août 2026.',
    ],
    curriculumPillars: [
      {
        title: 'Année 1 au Bénin · Socle Scientifique & Langues',
        topics: [
          'Mise à niveau intensive en mathématiques, logique et informatique',
          'Apprentissage intensif du mandarin (chinois) et anglais technique',
          'Préparation interculturelle et accompagnement consulaire',
        ],
      },
      {
        title: 'Années 2 & 3 en Chine · Robotique & Informatique',
        topics: [
          'Ingénierie informatique avancée et systèmes embarqués',
          'Initiation et travaux pratiques en robotique et automatisation',
          'Immersion laboratoire à l’Université Polytechnique de Shandong',
        ],
      },
      {
        title: 'Accompagnement & Diplomation',
        topics: [
          'Suivi administratif conjoint HECM — Université partenaire',
          'Projet technique de fin de cycle en environnement international',
          'Insertion technologique ou poursuite de spécialisation',
        ],
      },
    ],
    debouches: [
      'Spécialiste en informatique appliquée, systèmes embarqués ou robotique',
      'Ingénieur(e) technique trilingue (français, anglais, notions de mandarin)',
      'Intégration d’entreprises technologiques ou projets industriels sino-africains',
      'Poursuite vers des cycles ingénieurs ou Masters spécialisés',
    ],
    requiredDocuments: [
      'Dossier de candidature internationale retiré au secrétariat du siège (Jéricho, Cotonou).',
      'Copies légalisées de l’attestation, du relevé du Baccalauréat et des bulletins scolaires.',
      'Passeport en cours de validité et pièces d’état civil.',
      'Entretien de motivation et évaluation d’aptitude auprès de la direction académique.',
    ],
    sourceLabel: 'Direction de la Coopération & Mobilité HECM · Août 2026',
  },
  {
    slug: 'e-learning-hecm',
    code: 'FOAD',
    title: 'Formation à Distance & Outils Certifiants (hecm-elearning.net)',
    cycle: 'Mobilité & E-learning',
    enrolCycleId: 'toutes',
    domain: 'Mobilité & Distance',
    tuitionCategory: 'special',
    duration: 'Cursus Licence (3 ans) ou Master (2 ans) en ligne',
    schedule: 'Plateforme asynchrone 24h/24 + classes virtuelles + examens encadrés',
    prerequisites:
      'Mêmes prérequis académiques que les filières en présentiel (BAC pour la Licence, BAC+3 pour le Master).',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA (selon filière) · Barèmes L1/L2, L3 et Master M1/M2 selon le tarif officiel réglable en 3 tranches.',
    accreditation:
      'Plateforme officielle hecm-elearning.net · Même exigence LMD et accès aux examens ICDL',
    campusesNote:
      'Accessible depuis tout le Bénin, la diaspora et la sous-région, avec rattachement administratif aux campus HECM.',
    imageSrc: '/assets/formations/e-learning-hecm.jpg',
    altText: 'Étudiante suivant une formation universitaire à distance sur ordinateur connecté',
    imageCaption: 'Plateforme officielle hecm-elearning.net active depuis avril 2020 et examens ICDL.',
    excerpt:
      'Suivre les cours de Licence et de Master à distance sans interrompre son activité professionnelle ni quitter sa ville.',
    overview: [
      'Déployée sur hecm-elearning.net, l’offre de formation ouverte et à distance (FOAD) de HECM — École Leader permet aux professionnels en poste, résidents hors campus ou étudiants internationaux de préparer les mêmes diplômes LMD qu’en présentiel.',
      'Les apprenants accèdent aux supports de cours structurés, classes virtuelles synchrones avec les enseignants, forums tutorés et devoirs corrigés en continu.',
      'L’accompagnement reste relié à la qualité institutionnelle HECM : suivi administratif rigoureux, préparation au certificat numérique ICDL et évaluation académique encadrée.',
    ],
    curriculumPillars: [
      {
        title: 'Pédagogie Numérique Structurée',
        topics: [
          'Modules hebdomadaires, polycopiés numériques et capsules vidéo',
          'Séances interactives de regroupement en ligne avec les professeurs',
          'Suivi individuel d’assiduité et tutorat méthodologique',
        ],
      },
      {
        title: 'Filières Accessibles à Distance',
        topics: [
          'Principales Licences tertiaires (FCA, BFA, MCC, GRH, TL, EGP, SJP, SE, GCL, GPM, RI…)',
          'Spécialités de Master professionnel (M‑ACG, M‑MSP, M‑MP, M‑GRH, M‑BA, M‑FISC, M‑DA, M‑SE, M‑GCL, M‑GPM, M‑TL…)',
          'Accompagnement de mémoire à distance par des docteurs permanents',
        ],
      },
      {
        title: 'Certifications & Équipements Associés',
        topics: [
          'Préparation bureautique internationale au centre de test ICDL',
          'Accès aux ressources documentaires numériques et portail administratif',
          'Passerelles possibles vers le présentiel sur les 10 campus',
        ],
      },
    ],
    debouches: [
      'Évolution de carrière et promotion interne tout en conservant son emploi',
      'Reconnaissance académique identique aux promotions en présentiel',
      'Maîtrise démontrée des environnements de travail collaboratif à distance',
    ],
    requiredDocuments: [
      'Inscription en ligne via hecm.inscription.africawebstudent.net ou hecm-elearning.net.',
      'Copies numérisées et légalisées des diplômes requis selon le cycle visé (BAC ou Licence).',
      'Pièce d’identité valide, extrait d’acte de naissance légalisé et 2 photos d’identité.',
      'Connexion internet régulière et équipement informatique personnel.',
    ],
    sourceLabel: 'Portail hecm-elearning.net · HECM — École Leader',
  },
];

export const FORMATIONS_CATALOG: FormationTrack[] = [
  ...BASE_LICENCES,
  ...NEW_LICENCE_TERTIAIRES,
  ...NEW_LICENCE_INDUSTRIELLES,
  ...BASE_MASTERS,
  ...NEW_MASTER_TRACKS,
  ...SPECIAL_TRACKS,
];

