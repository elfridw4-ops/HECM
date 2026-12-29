import type { FormationTrack } from './formationsCatalog';
import {
  OFFICIAL_LICENCE_DOSSIER,
  OFFICIAL_MASTER_DOSSIER,
} from './tuitionSchedule';

export const NEW_LICENCE_TERTIAIRES: FormationTrack[] = [
  {
    slug: 'licence-sjp',
    code: 'SJP',
    title: 'Sciences Juridiques et Politiques',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Droit, Économie & Gouvernance',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites: 'Tout Baccalauréat ou équivalent, toutes séries.',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · Scolarité tertiaire L1/L2 : 415 000 F (jour) ou 365 000 F (soir) ; L3 : 640 000 F (anciens) ou 740 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Centre de test ICDL et encadrement par juristes et docteurs',
    campusesNote:
      'Filière proposée sur les campus de Cotonou, Abomey-Calavi, Porto-Novo et antennes régionales selon effectifs.',
    imageSrc: '/assets/formations/licence-sjp.jpg',
    altText: 'Salle d’audience judiciaire illustrant la Licence Sciences Juridiques et Politiques',
    imageCaption: 'Droit public, droit des affaires OHADA et analyse des institutions politiques.',
    excerpt:
      'Maîtriser le droit public et privé, le cadre OHADA et l’analyse des institutions politiques nationales et internationales.',
    overview: [
      'La Licence Sciences Juridiques et Politiques (SJP) prépare des juristes et analystes capables d’interpréter les textes normatifs, de sécuriser les actes juridiques et d’accompagner les administrations publiques comme les entreprises privées.',
      'Le parcours articule droit constitutionnel et administratif, droit civil et commercial OHADA, relations internationales et sociologie politique sur six semestres LMD.',
      'Les travaux dirigés de méthodologie juridique (commentaire d’arrêt, cas pratique, dissertation) et le stage de L3 ouvrent vers les professions judiciaires, les collectivités et le Master Droit des Affaires.',
    ],
    curriculumPillars: [
      {
        title: 'Droit Public & Institutions Politiques',
        topics: [
          'Droit constitutionnel, libertés publiques et droit administratif béninois',
          'Finances publiques et institutions de la République',
          'Science politique et sociologie des organisations publiques',
        ],
      },
      {
        title: 'Droit Privé & Espace OHADA',
        topics: [
          'Droit civil, des obligations et des contrats spéciaux',
          'Droit commercial général et droit des sociétés OHADA',
          'Droit du travail et contentieux social',
        ],
      },
      {
        title: 'Méthodologie & Pratique Juridique',
        topics: [
          'Rédaction d’actes juridiques, veille réglementaire et cas pratiques',
          'Procédure civile, pénale et administrative',
          'Outils bureautiques (ICDL) et stage professionnel en cabinet ou institution',
        ],
      },
    ],
    debouches: [
      'Juriste d’entreprise ou assistant(e) juridique en cabinet d’avocat, notariat ou banque',
      'Collaborateur(trice) en administration publique, ONG ou collectivité locale',
      'Chargé(e) d’études réglementaires et de conformité',
      'Poursuite en Master Droit des Affaires ou Fiscalité à HECM',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Siège Cotonou',
  },
  {
    slug: 'licence-se',
    code: 'SE',
    title: 'Sciences Économiques',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Droit, Économie & Gouvernance',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries C, D, B ou G2 recommandées ; autres séries acceptées en assumant les prérequis mathématiques et économiques).',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · Scolarité tertiaire L1/L2 : 415 000 F (jour) ou 365 000 F (soir) ; L3 : 640 000 F (anciens) ou 740 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Modélisation économique, statistiques appliquées et ICDL',
    campusesNote:
      'Disponible sur les campus principaux du Sud, Centre et Nord Bénin et à distance sur hecm-elearning.net.',
    imageSrc: '/assets/formations/licence-se.jpg',
    altText: 'Courbes de croissance macroéconomique et marchés financiers pour les Sciences Économiques',
    imageCaption: 'Analyse macroéconomique, économétrie et politiques publiques au service du développement.',
    excerpt:
      'Analyser les politiques macroéconomiques, modéliser les données économiques et évaluer les projets d’investissement.',
    overview: [
      'La Licence Sciences Économiques (SE) dote les apprenants d’une solide culture quantitative et analytique pour comprendre les mécanismes de croissance, de monnaie, de commerce international et de développement en zone UEMOA.',
      'Les enseignements allient microéconomie, macroéconomie, statistiques mathématiques, économétrie et économie publique dès les premiers semestres.',
      'Elle constitue la voie directe vers les métiers de l’analyse économique, de la statistique appliquée et vers le Master Sciences Économiques.',
    ],
    curriculumPillars: [
      {
        title: 'Théorie Économique & Zone UEMOA',
        topics: [
          'Microéconomie du consommateur, du producteur et des marchés',
          'Macroéconomie ouverte, politique monétaire et budgétaire (BCEAO/UEMOA)',
          'Économie du développement et intégration régionale africaine',
        ],
      },
      {
        title: 'Outils Quantitatifs & Économétrie',
        topics: [
          'Mathématiques appliquées à l’économie et probabilités',
          'Statistiques descriptives, inférentielles et sondages',
          'Économétrie de base et traitement de données sur tableur/logiciel (ICDL)',
        ],
      },
      {
        title: 'Analyse Sectorielle & Évaluation',
        topics: [
          'Économie agricole, industrielle et des services au Bénin',
          'Analyse coûts-bénéfices des projets publics et privés',
          'Stage d’études économiques et mémoire de fin de cycle',
        ],
      },
    ],
    debouches: [
      'Chargé(e) d’études économiques et statistiques en banque, institution ou ministère',
      'Analyste économique en bureau d’études ou ONG de développement',
      'Assistant(e) en planification financière et suivi de projets',
      'Poursuite en Master Sciences Économiques à HECM',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Siège Cotonou',
  },
  {
    slug: 'licence-gcl',
    code: 'GCL',
    title: 'Gestion des Collectivités Locales',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Droit, Économie & Gouvernance',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites: 'Tout Baccalauréat ou équivalent, toutes séries.',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · Scolarité tertiaire L1/L2 : 415 000 F (jour) ou 365 000 F (soir) ; L3 : 640 000 F (anciens) ou 740 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · En prise directe avec la décentralisation territoriale au Bénin',
    campusesNote:
      'Proposée sur les pôles HECM à travers les départements du Bénin (Sud, Centre et Nord).',
    imageSrc: '/assets/formations/licence-gcl.jpg',
    altText: 'Salle d’assemblée municipale illustrant la Gestion des Collectivités Locales',
    imageCaption: 'Administration communale, finances locales et planification du développement territorial.',
    excerpt:
      'Piloter les finances locales, le développement communal et l’administration des collectivités décentralisées au Bénin.',
    overview: [
      'Avec le maillage des communes béninoises, la Licence Gestion des Collectivités Locales (GCL) forme des cadres intermédiaires capables d’administrer efficacement les services municipaux, les budgets communaux et les projets territoriaux.',
      'Le cursus couvre le Code de l’administration territoriale en République du Bénin, la comptabilité publique locale, la fiscalité communale, l’état civil et la maîtrise d’ouvrage locale.',
      'Les stages en mairie, préfecture ou agence de développement intercommunale préparent l’accès aux responsabilités territoriales et au Master GCL.',
    ],
    curriculumPillars: [
      {
        title: 'Droit & Gouvernance Territoriale',
        topics: [
          'Décentralisation, compétences des communes et tutelle administrative au Bénin',
          'Organisation des services municipaux, secrétariat général et état civil',
          'Gouvernance participative et coopération décentralisée',
        ],
      },
      {
        title: 'Finances Publiques & Fiscalité Locale',
        topics: [
          'Élaboration, vote et exécution du budget communal (fonctionnement/investissement)',
          'Mobilisation des ressources fiscales locales et recettes non fiscales',
          'Contrôle financier, trésor communal et comptabilité matière',
        ],
      },
      {
        title: 'Planification & Projets Communaux',
        topics: [
          'Plan de Développement Communal (PDC) et budgets participatifs',
          'Suivi des équipements marchands, voirie et services de proximité',
          'Outils bureautiques (ICDL) et stage pratique en collectivité',
        ],
      },
    ],
    debouches: [
      'Cadre administratif(ve) ou financier(ère) en mairie, arrondissement ou intercommunalité',
      'Assistant(e) planification locale et suivi des budgets participatifs',
      'Chargé(e) d’appui aux collectivités dans les ONG et programmes d’aménagement',
      'Poursuite en Master Gestion des Collectivités Locales à HECM',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Siège Cotonou',
  },
  {
    slug: 'licence-gpm',
    code: 'GPM',
    title: 'Gestion et Passation des Marchés',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Droit, Économie & Gouvernance',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries A, B, C, D, G2 ou G3 recommandées).',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · Scolarité tertiaire L1/L2 : 415 000 F (jour) ou 365 000 F (soir) ; L3 : 640 000 F (anciens) ou 740 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Conformité Code des marchés publics UEMOA/Bénin et outils ICDL',
    campusesNote:
      'Disponible sur les campus principaux HECM et à distance sur hecm-elearning.net.',
    imageSrc: '/assets/formations/licence-gpm.jpg',
    altText: 'Signature de dossier contractuel et procédure d’appel d’offres',
    imageCaption: 'Maîtrise de la commande publique, des appels d’offres et des achats institutionnels.',
    excerpt:
      'Monter les dossiers d’appels d’offres, conduire les procédures de passation des marchés publics et assurer l’exécution des contrats.',
    overview: [
      'La Licence Gestion et Passation des Marchés (GPM) forme des spécialistes de la commande publique et des achats réglementés au sein des ministères, agences d’exécution, mairies, ONG et grandes entreprises soumissionnaires.',
      'Le programme enseigne le Code des marchés publics en vigueur au Bénin et dans l’espace UEMOA, la rédaction des Dossiers d’Appels d’Offres (DAO), l’analyse comparative des offres et le suivi administratif et financier de l’exécution.',
      'Elle ouvre naturellement vers le Master Gestion et Passation des Marchés pour accéder aux postes de Personne Responsable des Marchés Publics (PRMP) ou de spécialiste passation auprès des bailleurs.',
    ],
    curriculumPillars: [
      {
        title: 'Cadre Juridique de la Commande Publique',
        topics: [
          'Code des marchés publics du Bénin, directives UEMOA et délégations de service public',
          'Acteurs de la chaîne (PRMP, CCMP, organes de régulation ARMP/DNCMP)',
          'Déontologie, transparence et gestion des recours',
        ],
      },
      {
        title: 'Procédures & Montage des Dossiers (DAO / DP)',
        topics: [
          'Plan annuel de passation des marchés (PPM) et définition des besoins',
          'Élaboration des DAO (travaux, fournitures, services) et demandes de propositions',
          'Ouverture des plis, évaluation technique et financière, attribution provisoire',
        ],
      },
      {
        title: 'Suivi Contractuel & Achats Entreprise',
        topics: [
          'Gestion des marchés, avenants, cautions, décomptes et réceptions',
          'Techniques d’achats privés et réponse efficace aux appels d’offres (soumissionnaires)',
          'Dématérialisation (SIGMAP / e-procurement) et certification ICDL',
        ],
      },
    ],
    debouches: [
      'Assistant(e) ou chargé(e) de passation des marchés en administration ou projet',
      'Spécialiste montage des offres (Bid Manager) en entreprise de BTP, IT ou services',
      'Acheteur(euse) public ou privé et gestionnaire de contrats',
      'Poursuite en Master Gestion et Passation des Marchés à HECM',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Siège Cotonou',
  },
  {
    slug: 'licence-ri',
    code: 'RI',
    title: 'Relations Internationales',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Droit, Économie & Gouvernance',
    tuitionCategory: 'tertiaire',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) ou e-learning',
    prerequisites:
      'Tout Baccalauréat ou équivalent, toutes séries (aisance rédactionnelle et langues étrangères).',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · Scolarité tertiaire L1/L2 : 415 000 F (jour) ou 365 000 F (soir) ; L3 : 640 000 F (anciens) ou 740 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Coopération internationale, diplomatie économique et langues appliquées',
    campusesNote:
      'Dispensée sur les campus de Cotonou / Abomey-Calavi / Porto-Novo selon effectifs.',
    imageSrc: '/assets/formations/licence-ri.jpg',
    altText: 'Assemblée plénière d’un sommet diplomatique de l’Union Africaine illustrant les relations internationales',
    imageCaption: 'Géopolitique contemporaine, organisations internationales et coopération économique.',
    excerpt:
      'Comprendre les enjeux géopolitiques, le droit international public et les mécanismes de la coopération et diplomatie économique.',
    overview: [
      'La Licence Relations Internationales (RI) prépare des profils ouverts sur l’espace régional CEDEAO/UEMOA et les échanges mondiaux, capables d’évoluer au sein d’ONG internationales, d’organisations régionales, d’ambassades ou de groupes multinationaux.',
      'Le cursus combine histoire et théorie des relations internationales, droit international public, géopolitique africaine, commerce mondial, protocole diplomatique et pratique renforcée des langues étrangères.',
      'Un stage en organisme international, institution publique ou direction des partenariats valide l’ancrage professionnel de fin de Licence.',
    ],
    curriculumPillars: [
      {
        title: 'Géopolitique & Organisations Internationales',
        topics: [
          'Histoire des relations internationales et géopolitique contemporaine',
          'Système des Nations Unies, Union Africaine, CEDEAO et UEMOA',
          'Diplomatie bilatérale, multilatérale et prévention des conflits',
        ],
      },
      {
        title: 'Droit International & Coopération',
        topics: [
          'Droit international public, traités et droit humanitaire',
          'Politiques d’aide au développement, coopération décentralisée et ONG',
          'Pratique du protocole diplomatique et négociation interculturelle',
        ],
      },
      {
        title: 'Économie Mondiale & Langues Appliquées',
        topics: [
          'Économie internationale, ZLECAf et diplomatie économique',
          'Anglais diplomatique et pratique approfondie d’expression écrite',
          'Certification bureautique ICDL et stage de fin de cycle',
        ],
      },
    ],
    debouches: [
      'Assistant(e) de programme ou chargé(e) de partenariats en ONG internationale',
      'Collaborateur(trice) en représentation diplomatique, consulat ou organisme régional',
      'Chargé(e) de mission coopération internationale en ministère ou collectivité',
      'Analyste junior en relations institutionnelles et commerce international',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Siège Cotonou',
  },
];

export const NEW_LICENCE_INDUSTRIELLES: FormationTrack[] = [
  {
    slug: 'licence-ssi',
    code: 'SSI',
    title: 'Sécurité des Systèmes Informatiques',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel (cours du jour et du soir) avec ateliers cybersécurité',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries C, D, E ou F2 recommandées ; des bacheliers littéraires suivent aussi cette filière en assumant les prérequis scientifiques et la charge supplémentaire).',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · Scolarité industrielle L1/L2 : 440 000 F (jour) ou 395 000 F (soir) ; L3 : 670 000 F (anciens) ou 770 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Filière industrielle adossée aux plateaux informatiques HECM',
    campusesNote:
      'Dispensée sur les campus équipés de salles informatiques et laboratoires réseaux (Cotonou, Abomey-Calavi…).',
    imageSrc: '/assets/formations/licence-ssi.jpg',
    altText: 'Centre de supervision réseau et cybersécurité en temps réel',
    imageCaption: 'Cybersécurité opérationnelle, protection des réseaux et audit des systèmes d’information.',
    excerpt:
      'Protéger les infrastructures réseaux, sécuriser les applications et prévenir les incidents cyber dans les organisations.',
    overview: [
      'Face à la numérisation rapide des banques, télécoms et services publics en Afrique de l’Ouest, la Licence Sécurité des Systèmes Informatiques (SSI) forme des techniciens supérieurs spécialisés en cyberdéfense opérationnelle.',
      'Le programme combine administration système Linux/Windows, sécurité des réseaux et pare-feu, cryptographie appliquée, sécurisation des développements web/API et analyse de vulnérabilités.',
      'Les travaux pratiques en laboratoire de simulation d’attaques/défense et le stage de troisième année préparent à la gestion quotidienne de la sécurité SI ou au Master Génie Informatique.',
    ],
    curriculumPillars: [
      {
        title: 'Sécurité des Réseaux & Infrastructures',
        topics: [
          'Architecture sécurisée LAN/WAN, VPN, VLAN et pare-feu nouvelle génération',
          'Durcissement des systèmes d’exploitation Linux et Windows Server',
          'Détection d’intrusion (IDS/IPS) et supervision de journaux sécurité',
        ],
      },
      {
        title: 'Cryptographie & Sécurité Applicative',
        topics: [
          'Cryptographie symétrique/asymétrique, PKI et certificats numériques',
          'Sécurisation des bases de données et des applications web (OWASP)',
          'Gestion des identités, des accès (IAM) et sauvegardes résilientes',
        ],
      },
      {
        title: 'Audit Technique & Cadre Réglementaire',
        topics: [
          'Tests d’intrusion éthiques de premier niveau et analyse de vulnérabilités',
          'Code du numérique du Bénin, protection des données (APDP) et PCA/PRA',
          'Projet technique tutoré et stage en entreprise',
        ],
      },
    ],
    debouches: [
      'Technicien(ne) supérieur(e) en sécurité informatique et réseaux',
      'Analyste SOC junior / administrateur(trice) pare-feu et sécurité systèmes',
      'Assistant(e) auditeur(trice) cybersécurité et conformité numérique',
      'Poursuite en Master Génie Informatique à HECM',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Filières industrielles',
  },
  {
    slug: 'licence-genie-civil',
    code: 'GC',
    title: 'Génie Civil',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel avec ateliers de calcul de structures, DAO/BIM et chantiers',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries scientifiques et techniques C, D, E ou F4 recommandées ; autres séries acceptées en assumant les prérequis scientifiques et la charge supplémentaire).',
    tuitionSummary:
      'Droit d’inscription 85 000 F CFA · Scolarité industrielle L1/L2 : 440 000 F (jour) ou 395 000 F (soir) ; L3 : 670 000 F (anciens) ou 770 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Filière industrielle polytechnique BTP et infrastructures',
    campusesNote:
      'Dispensée sur les pôles techniques HECM équipés pour les sciences de l’ingénieur.',
    imageSrc: '/assets/formations/licence-genie-civil.jpg',
    altText: 'Armatures métalliques, poteaux béton et fondations d’un chantier de bâtiment et génie civil',
    imageCaption: 'Conception de bâtiments, calcul de structures, matériaux et conduite de travaux BTP.',
    excerpt:
      'Concevoir, dimensionner et conduire la réalisation d’ouvrages de bâtiment et travaux publics dans le respect des normes de sécurité.',
    overview: [
      'Dans un contexte d’investissements majeurs dans les routes, bâtiments publics et logements au Bénin, la Licence Génie Civil (GC) forme des conducteurs de travaux, projeteurs et techniciens supérieurs de bureau d’études immédiatement opérationnels.',
      'Le cursus couvre la résistance des matériaux (RDM), le béton armé, la mécanique des sols (géotechnique), les procédés généraux de construction, le métré/devis et les logiciels de dessin assisté par ordinateur (AutoCAD, robotique de calcul).',
      'Les visites techniques et stages obligatoires sur chantier ou en cabinet d’ingénierie valident la maîtrise terrain avant la soutenance.',
    ],
    curriculumPillars: [
      {
        title: 'Mécanique des Structures & Matériaux',
        topics: [
          'Résistance des matériaux (RDM) et mécanique des milieux continus',
          'Calcul des structures en béton armé, construction métallique et bois',
          'Essais de laboratoire sur granulats, mortiers, bétons et géotechnique',
        ],
      },
      {
        title: 'Dessin Technique, DAO & Conception BTP',
        topics: [
          'Lecture de plans d’architecture, ferraillage et coffrage',
          'Conception assistée par ordinateur (AutoCAD 2D/3D) et bases BIM',
          'Voirie et Réseaux Divers (VRD) et tracés routiers',
        ],
      },
      {
        title: 'Métré, Organisation & Conduite de Chantier',
        topics: [
          'Avant-métré, étude de prix, devis quantitatif-estimatif et planification',
          'Organisation de chantier, sécurité (HSE BTP) et contrôle d’exécution',
          'Stage pratique sur chantier ou en bureau d’études et mémoire',
        ],
      },
    ],
    debouches: [
      'Conducteur(trice) de travaux bâtiment et travaux publics',
      'Technicien(ne) supérieur(e) ou projeteur DAO en bureau d’études BTP',
      'Métreur-vérificateur(trice) et chiffreur d’opérations de construction',
      'Contrôleur(euse) technique qualité matériaux et suivi de chantiers',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Filières industrielles',
  },
  {
    slug: 'licence-geometre-topographe',
    code: 'GT',
    title: 'Géomètre Topographe',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel avec travaux pratiques de levés terrain et traitement SIG/DAO',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries scientifiques et techniques C, D, E ou F4 recommandées ; autres séries acceptées en assumant les prérequis scientifiques et la charge supplémentaire).',
    tuitionSummary:
      'Droit d’inscription 85 000 F CFA · Scolarité industrielle L1/L2 : 440 000 F (jour) ou 395 000 F (soir) ; L3 : 670 000 F (anciens) ou 770 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Filière industrielle de topographie, foncier et géomatique',
    campusesNote:
      'Dispensée sur les campus techniques dotés d’équipements topographiques.',
    imageSrc: '/assets/formations/licence-geometre-topographe.jpg',
    altText: 'Théodolite optique de précision utilisé pour les levés topographiques sur le terrain',
    imageCaption: 'Levés topographiques, géodésie, cadastre foncier et systèmes d’information géographique.',
    excerpt:
      'Réaliser des levés topographiques de précision, implanter des ouvrages et exploiter les données foncières et géomatiques (SIG).',
    overview: [
      'Indispensable aux opérations d’aménagement urbain, de sécurisation foncière (cadastre/ANDF) et d’infrastructures routières, la Licence Géomètre Topographe (GT) forme des techniciens rigoureux de terrain et de traitement numérique.',
      'Les apprenants maîtrisent la planimétrie, le nivellement géométrique et trigonométrique, les stations totales et le positionnement GNSS/GPS, ainsi que le report cartographique sur Covadis/AutoCAD et les SIG.',
      'La formation associe droit foncier béninois, calculs topométriques avancés et stages en cabinet de géomètre-expert ou entreprise de travaux publics.',
    ],
    curriculumPillars: [
      {
        title: 'Topométrie & Instruments de Mesure',
        topics: [
          'Nivellement, cheminements polygonaux et calculs de coordonnées',
          'Utilisation des théodolites, stations totales et récepteurs GNSS/RTK',
          'Implantation de bâtiments, axes routiers et ouvrages VRD',
        ],
      },
      {
        title: 'Cartographie Numérique, DAO & SIG',
        topics: [
          'Traitement de levés sur logiciels spécialisés (AutoCAD, Covadis)',
          'Systèmes d’Information Géographique (SIG) et bases de photogrammétrie/drone',
          'Modélisation numérique de terrain (MNT) et calcul de cubatures',
        ],
      },
      {
        title: 'Droit Foncier & Cadastre',
        topics: [
          'Code foncier et domanial en République du Bénin',
          'Plans parcellaires, lotissements, morcellements et bornage',
          'Stage pratique en cabinet de géomètre ou bureau VRD',
        ],
      },
    ],
    debouches: [
      'Technicien(ne) supérieur(e) géomètre en cabinet de géomètre-expert',
      'Topographe d’entreprise BTP, routière ou minière',
      'Opérateur(trice) cadastre, cartographie et géomatique / SIG',
      'Assistant(e) d’aménagement foncier et VRD',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Filières industrielles',
  },
  {
    slug: 'licence-geer',
    code: 'GEER',
    title: 'Génie Électrique et Énergies Renouvelables',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel avec travaux pratiques d’électrotechnique et solaire photovoltaïque',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries C, D, E, F2 ou F3 recommandées ; autres séries acceptées en assumant les prérequis scientifiques et la charge supplémentaire).',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · Scolarité industrielle L1/L2 : 440 000 F (jour) ou 395 000 F (soir) ; L3 : 670 000 F (anciens) ou 770 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Filière industrielle dédiée à la transition énergétique et aux réseaux électriques',
    campusesNote:
      'Proposée sur les pôles techniques dotés d’ateliers électriques.',
    imageSrc: '/assets/formations/licence-geer.jpg',
    altText: 'Centrale solaire photovoltaïque illustrant le Génie Électrique et les Énergies Renouvelables',
    imageCaption: 'Installations électriques industrielles, automatismes et dimensionnement solaire photovoltaïque.',
    excerpt:
      'Dimensionner, installer et maintenir des réseaux électriques industriels, automatismes et centrales solaires photovoltaïques.',
    overview: [
      'La Licence Génie Électrique et Énergies Renouvelables (GEER) répond au fort besoin du Bénin et de la sous-région en spécialistes capables de concevoir des installations électriques fiables et de déployer des solutions solaires hybrides.',
      'Le cursus associe électrotechnique, électronique de puissance, automatismes industriels (API), schémas électriques normalisés ainsi que le dimensionnement complet des systèmes photovoltaïques autonomes et raccordés réseau.',
      'La pratique atelier sur appareillage électrique et le stage en entreprise énergétique ou industrielle assurent l’employabilité immédiate.',
    ],
    curriculumPillars: [
      {
        title: 'Électrotechnique & Installations Industrielles',
        topics: [
          'Circuits triphasés, machines électriques (moteurs, transformateurs)',
          'Schémas électriques, appareillage de protection et normes d’installation BT/HTA',
          'Maintenance préventive et corrective des équipements électromécaniques',
        ],
      },
      {
        title: 'Énergies Renouvelables & Solaire Photovoltaïque',
        topics: [
          'Gisement solaire, cellules PV, onduleurs et stockage sur batteries',
          'Dimensionnement d’installations solaires domestiques, agricoles et industrielles',
          'Efficacité énergétique et audit des consommations électriques',
        ],
      },
      {
        title: 'Automatismes & Régulation',
        topics: [
          'Électronique de puissance et variateurs de vitesse',
          'Logique câblée et programmation d’Automates Programmables Industriels (API)',
          'Sécurité électrique (habilitation) et stage technique en entreprise',
        ],
      },
    ],
    debouches: [
      'Technicien(ne) supérieur(e) en génie électrique et maintenance industrielle',
      'Chef(fe) d’équipe ou concepteur(trice) d’installations solaires photovoltaïques',
      'Automaticien(ne) junior et exploitant(e) de réseaux électriques',
      'Technico-commercial en équipements électriques et solutions solaires',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Filières industrielles',
  },
  {
    slug: 'licence-eau-assainissement',
    code: 'EA',
    title: 'Eau et Assainissement',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel avec analyses en laboratoire LACQE et chantiers hydrauliques',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries C, D ou F4 recommandées ; autres séries acceptées en assumant les prérequis scientifiques et la charge supplémentaire).',
    tuitionSummary:
      'Droit d’inscription 65 000 F CFA · Scolarité industrielle L1/L2 : 440 000 F (jour) ou 395 000 F (soir) ; L3 : 670 000 F (anciens) ou 770 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Adossée au laboratoire d’analyses des eaux LACQE de HECM inauguré fin 2025',
    campusesNote:
      'Dispensée sur les pôles scientifiques connectés au laboratoire LACQE (Cotonou / Abomey-Calavi).',
    imageSrc: '/assets/formations/licence-eau-assainissement.jpg',
    altText: 'Station moderne de traitement et d’épuration des eaux',
    imageCaption: 'Hydraulique, traitement et analyse de la qualité des eaux avec le laboratoire LACQE.',
    excerpt:
      'Concevoir des réseaux d’alimentation en eau potable, piloter le traitement des eaux et gérer les ouvrages d’assainissement.',
    overview: [
      'Directement renforcée par le laboratoire d’analyses des eaux LACQE inauguré fin 2025 à HECM, la Licence Eau et Assainissement (EA) forme des spécialistes de l’accès à l’eau potable et de la gestion durable des eaux usées et pluviales.',
      'Les étudiantes et étudiants travaillent l’hydraulique générale et urbaine, l’hydrogéologie, les procédés physico-chimiques et biologiques de potabilisation et d’épuration ainsi que le dimensionnement des réseaux d’assainissement.',
      'Les analyses pratiques au laboratoire LACQE et les stages auprès des opérateurs publics, bureaux d’études et ONG WASH confèrent une compétence rare sur le marché.',
    ],
    curriculumPillars: [
      {
        title: 'Hydraulique & Alimentation en Eau Potable (AEP)',
        topics: [
          'Mécanique des fluides, hydraulique en charge et à surface libre',
          'Hydrogéologie appliquée, forages et captages d’eau',
          'Dimensionnement de châteaux d’eau et réseaux de distribution AEP',
        ],
      },
      {
        title: 'Qualité & Traitement des Eaux (LACQE)',
        topics: [
          'Analyses physico-chimiques et bactériologiques des eaux au laboratoire LACQE',
          'Procédés de potabilisation (coagulation, filtration, désinfection)',
          'Surveillance des paramètres de potabilité et métrologie',
        ],
      },
      {
        title: 'Assainissement & Gestion des Déchets',
        topics: [
          'Collecte et traitement des eaux usées et drainage des eaux pluviales',
          'Assainissement autonome, boues de vidange et gestion des déchets solides',
          'Études d’impact environnemental et stage terrain WASH / hydraulique',
        ],
      },
    ],
    debouches: [
      'Technicien(ne) supérieur(e) en hydraulique urbaine/rurale et AEP',
      'Analyste qualité des eaux et exploitation de stations de traitement',
      'Chargé(e) d’opérations Eau, Hygiène et Assainissement (WASH) en ONG ou mairie',
      'Assistant(e) d’études techniques en bureau d’ingénierie hydraulique',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 & Laboratoire LACQE',
  },
  {
    slug: 'licence-hotellerie-restauration',
    code: 'HR',
    title: 'Hôtellerie et Restauration',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Services & Tourisme',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel · Travaux pratiques d’accueil, art culinaire et service en salle',
    prerequisites: 'Tout Baccalauréat ou équivalent, toutes séries.',
    tuitionSummary:
      'Droit d’inscription 65 000 F CFA · Scolarité industrielle L1/L2 : 440 000 F (jour) ou 395 000 F (soir) ; L3 : 670 000 F (anciens) ou 770 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Filière professionnelle pratique adaptée aux standards hôteliers internationaux',
    campusesNote:
      'Proposée sur les pôles équipés de Cotonou / Abomey-Calavi / Porto-Novo selon ouverture annuelle.',
    imageSrc: '/assets/formations/licence-hotellerie-restauration.jpg',
    altText: 'Salle gastronomique dressée selon les standards de la haute hôtellerie et restauration',
    imageCaption: 'Pratique professionnelle en restauration, hébergement et arts du service.',
    excerpt:
      'Maîtriser les techniques opérationnelles de la restauration, des arts de la table et de l’exploitation hôtelière professionnelle.',
    overview: [
      'Complémentaire de la Licence tertiaire Tourisme et Hôtellerie, la filière Hôtellerie et Restauration (HR) met l’accent sur la pratique opérationnelle de terrain : production culinaire, service en salle, gestion des stocks F&B et exploitation hôtelière.',
      'Le parcours prépare aux exigences d’hygiène HACCP, de gastronomie béninoise et internationale, de sommellerie/bar et d’encadrement de brigade ou d’étages.',
      'Les ateliers pratiques intensifs et les stages en hôtels classés et complexes touristiques assurent une insertion rapide au Bénin et à l’international.',
    ],
    curriculumPillars: [
      {
        title: 'Arts Culinaires & Production Restauration',
        topics: [
          'Techniques culinaires fondamentales, patrimoniaux béninois et cuisine internationale',
          'Hygiène alimentaire, traçabilité HACCP et sécurité en cuisine',
          'Conception de cartes, fiches techniques et maîtrise des coûts matières',
        ],
      },
      {
        title: 'Service en Salle, Bar & Hébergement',
        topics: [
          'Arts de la table, service à l’assiette et protocole banquet/événementiel',
          'Gestion des réservations, réception hôtelière et gouvernance d’étages',
          'Accueil client multilingue et standards des établissements classés',
        ],
      },
      {
        title: 'Exploitation & Management d’Établissement',
        topics: [
          'Approvisionnements F&B, économat et contrôle des ratios de restauration',
          'Animation d’équipe en salle ou en cuisine',
          'Stage professionnel de longue durée et soutenance appliquée',
        ],
      },
    ],
    debouches: [
      'Maître d’hôtel, chef(fe) de rang ou responsable de restauration (F&B)',
      'Gouvernant(e) ou chef(fe) de réception en complexe hôtelier',
      'Assistant(e) de direction d’hôtel, restaurant ou service traiteur',
      'Porteur(euse) de projet de restauration ou d’écolodge',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Filières industrielles',
  },
  {
    slug: 'licence-froid-climatisation',
    code: 'FC',
    title: 'Froid et Climatisation',
    cycle: 'Licence (BAC+3)',
    enrolCycleId: 'licence',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '3 ans (6 semestres · LMD)',
    schedule: 'Présentiel avec ateliers thermodynamiques, installations et dépannage',
    prerequisites:
      'Tout Baccalauréat ou équivalent (séries C, D, E, F2, F3 ou froid recommandées ; autres séries acceptées en assumant les prérequis techniques manquants).',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · Scolarité industrielle L1/L2 : 440 000 F (jour) ou 395 000 F (soir) ; L3 : 670 000 F (anciens) ou 770 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Filière industrielle de génie climatique et chaîne du froid',
    campusesNote:
      'Dispensée sur les pôles techniques dotés d’équipements frigorifiques et thermiques.',
    imageSrc: '/assets/formations/licence-froid-climatisation.jpg',
    altText: 'Unités industrielles de conditionnement d’air et de traitement thermique en toiture',
    imageCaption: 'Génie frigorifique industriel, conditionnement d’air et maintenance thermique.',
    excerpt:
      'Dimensionner, installer et assurer la maintenance des systèmes de froid industriel, chambres froides et climatisation.',
    overview: [
      'Essentielle aux secteurs agroalimentaire, pharmaceutique, hospitalier et tertiaire en climat tropical, la Licence Froid et Climatisation (FC) forme des techniciens supérieurs capables de gérer les installations frigorifiques et de génie climatique.',
      'Le cursus couvre la thermodynamique appliquée, les fluides frigorigènes respectueux de l’environnement, les bilans thermiques des chambres froides, les systèmes VRV/centrales de traitement d’air et la régulation électrique.',
      'L’accent est mis sur la pratique du montage, le brasage, le tirage au vide, le diagnostic de pannes et la maintenance énergétique.',
    ],
    curriculumPillars: [
      {
        title: 'Thermodynamique & Cycles Frigorifiques',
        topics: [
          'Bilans thermiques, diagramme enthalpique et transfert de chaleur',
          'Technologie des compresseurs, condenseurs, détendeurs et évaporateurs',
          'Fluides frigorigènes et bonnes pratiques environnementales',
        ],
      },
      {
        title: 'Froid Commercial, Industriel & Climatisation',
        topics: [
          'Chambres froides positives/négatives et chaîne du froid agroalimentaire',
          'Climatisation split, multi-split, VRV/DRV et centrales d’air (CTA)',
          'Dimensionnement des réseaux aérauliques et hydrauliques d’eau glacée',
        ],
      },
      {
        title: 'Régulation Électrique & Maintenance',
        topics: [
          'Schémas électriques frigorifiques, automates et régulation électronique',
          'Diagnostic de pannes, remise en service et maintenance préventive',
          'Sécurité sur site industriel et stage pratique de L3',
        ],
      },
    ],
    debouches: [
      'Technicien(ne) supérieur(e) en froid industriel et climatisation centrale',
      'Chef(fe) d’atelier ou responsable maintenance thermique en agro-industrie/hôtel/hôpital',
      'Installateur(trice) et metteur au point de systèmes VRV et chambres froides',
      'Entrepreneur(euse) ou prestataire technique en génie climatique',
    ],
    requiredDocuments: [...OFFICIAL_LICENCE_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Filières industrielles',
  },
];

export const NEW_MASTER_TRACKS: FormationTrack[] = [
  {
    slug: 'master-tourisme',
    code: 'M‑TOUR',
    title: 'Master Tourisme',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Services & Tourisme',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Tourisme, Hôtellerie, Gestion, Marketing, Histoire-Patrimoine ou équivalent.',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · M1 : 914 000 F (anciens) ou 964 000 F (nouveaux) ; M2 : 1 064 000 F (anciens) ou 1 164 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Encadrement doctoral et en phase avec la stratégie touristique nationale',
    campusesNote:
      'Cours du soir sur les principaux campus et accès à distance via hecm-elearning.net.',
    imageSrc: '/assets/formations/master-tourisme.jpg',
    altText: 'Complexe hôtelier et balnéaire illustrant le Master Tourisme',
    imageCaption: 'Management des destinations, hôtellerie de haut standing et ingénierie culturelle.',
    excerpt:
      'Diriger des complexes hôteliers, structurer des destinations culturelles et piloter des projets d’investissement touristique.',
    overview: [
      'En réponse au développement des pôles touristiques et patrimoniaux du Bénin (Ouidah, Abomey, Porto-Novo, Pendjari), le Master Tourisme forme des dirigeants capables de concevoir et rentabiliser l’offre touristique et hôtelière.',
      'Le programme approfondit le revenue management hôtelier, l’ingénierie du tourisme durable et mémoriel, le marketing international des destinations et la gestion d’événements d’envergure.',
      'Organisé en cours du soir et en e-learning, il s’adresse tant aux jeunes diplômés qu’aux professionnels souhaitant accéder à la direction d’établissements ou de projets.',
    ],
    curriculumPillars: [
      {
        title: 'Ingénierie & Management de Destination',
        topics: [
          'Politiques publiques du tourisme, valorisation patrimoniale et écotourisme',
          'Montage de projets d’investissement touristique et hôtelier',
          'Partenariats public-privé et qualité d’accueil international',
        ],
      },
      {
        title: 'Direction Hôtelière & Revenue Management',
        topics: [
          'Stratégie tarifaire dynamique, distribution OTA et contrôle de gestion hôtelier',
          'Standardisation de qualité des établissements haut de gamme',
          'Tourisme d’affaires (MICE) et grands événements culturels',
        ],
      },
      {
        title: 'Stratégie Digitale & Mémoire',
        topics: [
          'Marketing territorial international et e-réputation',
          'Droit du tourisme et transport aérien international',
          'Mémoire professionnel et soutenance devant jury',
        ],
      },
    ],
    debouches: [
      'Directeur(trice) d’hôtel, de complexe touristique ou d’agence réceptive',
      'Chef(fe) de projet aménagement touristique et valorisation culturelle',
      'Responsable office de tourisme, événementiel ou promotion de destination',
      'Consultant(e) en ingénierie hôtelière et touristique',
    ],
    requiredDocuments: [...OFFICIAL_MASTER_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Masters (BAC+5)',
  },
  {
    slug: 'master-droit-affaires',
    code: 'M‑DA',
    title: 'Master Droit des Affaires',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Droit, Économie & Gouvernance',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Droit, Sciences Juridiques et Politiques ou diplôme équivalent.',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · M1 : 914 000 F (anciens) ou 964 000 F (nouveaux) ; M2 : 1 064 000 F (anciens) ou 1 164 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Spécialisation approfondie en droit OHADA, contrats et arbitrage',
    campusesNote:
      'Dispensé en cours du soir sur nos principaux pôles et en ligne sur hecm-elearning.net.',
    imageSrc: '/assets/formations/master-droit-affaires.jpg',
    altText: 'Bibliothèque juridique spécialisée pour le Master Droit des Affaires OHADA',
    imageCaption: 'Ingénierie juridique OHADA, contrats commerciaux et sécurisation des entreprises.',
    excerpt:
      'Sécuriser la vie juridique des sociétés dans l’espace OHADA, négocier les contrats d’affaires et gérer les litiges commerciaux.',
    overview: [
      'Le Master Droit des Affaires forme des juristes d’entreprise seniors, conseils juridiques et cadres conformité maîtrisant les Actes uniformes OHADA et la pratique contractuelle des affaires en Afrique de l’Ouest.',
      'Le cursus couvre le droit des sociétés approfondi et la gouvernance, les sûretés et procédures collectives, le droit bancaire et des assurances (UEMOA/CIMA), la propriété intellectuelle et l’arbitrage commercial CCJA.',
      'Il prépare également aux concours professionnels judiciaires et à la direction juridique des groupes.',
    ],
    curriculumPillars: [
      {
        title: 'Droit des Sociétés & Ingénierie OHADA',
        topics: [
          'Gouvernance des sociétés commerciales, fusions, scissions et restructurations',
          'Droit des sûretés, garanties bancaires et procédures collectives d’apurement du passif',
          'Droit du commerce électronique et conformité des affaires',
        ],
      },
      {
        title: 'Contrats, Finance & Investissements',
        topics: [
          'Rédaction et négociation des contrats internationaux et partenariats (PPP)',
          'Droit bancaire UMOA, marchés financiers et droit des assurances CIMA',
          'Droit fiscal des affaires et propriété intellectuelle (OAPI)',
        ],
      },
      {
        title: 'Contentieux, Arbitrage & Mémoire',
        topics: [
          'Recouvrement des créances, voies d’exécution et arbitrage CCJA/OHADA',
          'Contentieux commercial et droit pénal des affaires',
          'Mémoire de recherche appliquée et soutenance publique',
        ],
      },
    ],
    debouches: [
      'Directeur(trice) juridique ou juriste d’affaires senior en entreprise/banque',
      'Conseil juridique et fiscal en cabinet ou société d’audit',
      'Chargé(e) de conformité réglementaire et contentieux commercial',
      'Préparation aux carrières d’avocat, notaire ou juriste arbitrage',
    ],
    requiredDocuments: [...OFFICIAL_MASTER_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Masters (BAC+5)',
  },
  {
    slug: 'master-sciences-economiques',
    code: 'M‑SE',
    title: 'Master Sciences Économiques',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Droit, Économie & Gouvernance',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Sciences Économiques, Économétrie, Finance ou Mathématiques appliquées.',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · M1 : 914 000 F (anciens) ou 964 000 F (nouveaux) ; M2 : 1 064 000 F (anciens) ou 1 164 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Encadrement doctoral et économie appliquée de l’espace UEMOA',
    campusesNote:
      'Disponible en cours du soir sur Cotonou/Calavi et à distance via hecm-elearning.net.',
    imageSrc: '/assets/formations/master-sciences-economiques.jpg',
    altText: 'Conférence économique et séminaire d’analyse macroéconomique',
    imageCaption: 'Économétrie avancée, analyse macroéconomique et évaluation des politiques publiques.',
    excerpt:
      'Conduire des analyses économétriques avancées, concevoir et évaluer les politiques économiques publiques ou sectorielles.',
    overview: [
      'Destiné aux futurs économistes d’institutions publiques, banques centrales, cabinets de conseil et ONG internationales, le Master Sciences Économiques approfondit les instruments quantitatifs de prévision et d’évaluation.',
      'Les séminaires portent sur l’économétrie des séries temporelles et de panel, l’économie monétaire et financière UEMOA, la planification économique et l’évaluation d’impact des programmes de développement.',
      'L’encadrement par des enseignants-chercheurs docteurs garantit la rigueur scientifique jusqu’à la soutenance du mémoire.',
    ],
    curriculumPillars: [
      {
        title: 'Macroéconomie & Politiques Économiques',
        topics: [
          'Modélisation macroéconomique, croissance et conjoncture en Afrique de l’Ouest',
          'Politique monétaire BCEAO, stabilité financière et dette publique',
          'Économie internationale, commerce et compétitivité',
        ],
      },
      {
        title: 'Économétrie & Analyse Quantitative',
        topics: [
          'Économétrie avancée (séries temporelles, données de panel, choix discrets)',
          'Méthodes quantitatives d’évaluation d’impact des projets et réformes',
          'Exploitation statistique et prévision sous logiciels spécialisés',
        ],
      },
      {
        title: 'Économie Publique & Recherche',
        topics: [
          'Budget-programme, dépense publique et économie du développement',
          'Économie agricole, climatique et transformation structurelle',
          'Mémoire de recherche appliquée',
        ],
      },
    ],
    debouches: [
      'Économiste d’étude ou prévisionniste en banque, ministère ou organisme international',
      'Analyste politique économique et évaluateur(trice) d’impact',
      'Consultant(e) en stratégie économique et modélisation financière',
      'Poursuite doctorale en sciences économiques',
    ],
    requiredDocuments: [...OFFICIAL_MASTER_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Masters (BAC+5)',
  },
  {
    slug: 'master-gestion-collectivites-locales',
    code: 'M‑GCL',
    title: 'Master Gestion des Collectivités Locales',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Droit, Économie & Gouvernance',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Gestion des Collectivités Locales, Droit public, Économie, Gestion ou expérience territoriale.',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · M1 : 914 000 F (anciens) ou 964 000 F (nouveaux) ; M2 : 1 064 000 F (anciens) ou 1 164 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Haut encadrement administratif, financier et territorial des communes',
    campusesNote:
      'Accessible en cours du soir et en e-learning sur l’ensemble des départements du Bénin.',
    imageSrc: '/assets/formations/master-gestion-collectivites-locales.jpg',
    altText: 'Entrée officielle de la Mairie de Porto-Novo au Bénin illustrant la gestion des collectivités locales',
    imageCaption: 'Direction administrative, finances locales et développement durable des territoires.',
    excerpt:
      'Assurer la direction stratégique et financière des communes, l’intercommunalité et le pilotage des investissements territoriaux.',
    overview: [
      'Conçu pour les cadres communaux, futurs secrétaires exécutifs de mairie et spécialistes de la gouvernance territoriale, le Master Gestion des Collectivités Locales renforce les compétences stratégiques en administration locale.',
      'Les séminaires approfondissent l’ingénierie financière locale (FADeC, partenariats public-privé communaux, emprunts), l’aménagement du territoire, le contrôle de gestion public et le pilotage des délégations de services marchands.',
      'La formule soir et e-learning permet aux agents déjà en poste dans les 77 communes du Bénin de monter en qualification sans interrompre leur service.',
    ],
    curriculumPillars: [
      {
        title: 'Direction Territoriale & Réforme Communale',
        topics: [
          'Management stratégique des administrations municipales et séparation des fonctions',
          'Intercommunalité, coopération décentralisée et financement international',
          'Gouvernance numérique locale et gestion du personnel territorial',
        ],
      },
      {
        title: 'Finances Locales & Maîtrise d’Ouvrage',
        topics: [
          'Ingénierie fiscale locale, fonds nationaux (FADeC) et comptabilité publique locale',
          'Montage, financement et suivi des infrastructures communales et PPP locaux',
          'Audit et contrôle de gestion des services publics locaux',
        ],
      },
      {
        title: 'Aménagement & Développement Durable',
        topics: [
          'Schémas Directeurs d’Aménagement Communal (SDAC) et foncier urbain',
          'Résilience climatique locale, eau, assainissement et services marchands',
          'Mémoire appliqué à une problématique territoriale réelle',
        ],
      },
    ],
    debouches: [
      'Cadre de direction communale (administration, finances, planification)',
      'Directeur(trice) ou responsable financier(ère) en collectivité ou organisme intercommunal',
      'Expert(e) appui à la décentralisation auprès des ministères, ONG et bailleurs',
      'Consultant(e) en finances publiques locales et gouvernance territoriale',
    ],
    requiredDocuments: [...OFFICIAL_MASTER_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Masters (BAC+5)',
  },
  {
    slug: 'master-passation-marches',
    code: 'M‑GPM',
    title: 'Master Gestion et Passation des Marchés',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Droit, Économie & Gouvernance',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Passation des Marchés, Droit, Économie, Gestion, Ingénierie ou expérience de la commande publique.',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · M1 : 914 000 F (anciens) ou 964 000 F (nouveaux) ; M2 : 1 064 000 F (anciens) ou 1 164 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Référentiels nationaux (ARMP/DNCMP), UEMOA et bailleurs internationaux',
    campusesNote:
      'Proposé en cours du soir sur Cotonou/Calavi et sur hecm-elearning.net.',
    imageSrc: '/assets/formations/master-passation-marches.jpg',
    altText: 'Accord contractuel et passation de marché entre partenaires institutionnels',
    imageCaption: 'Expertise commande publique, procédures Banque mondiale / BAD et audit des marchés.',
    excerpt:
      'Exercer au plus haut niveau la responsabilité de passation, de régulation, d’audit et de direction juridique des marchés publics et PPP.',
    overview: [
      'Le Master Gestion et Passation des Marchés répond aux exigences techniques de la commande publique moderne au Bénin et auprès des bailleurs de fonds internationaux (Banque mondiale, BAD, AFD, Union européenne).',
      'Le programme maîtrise l’ensemble du cycle : planification stratégique des achats, montage des marchés complexes et partenariats public-privé (PPP), gestion des réclamations, règlement des litiges et audit de conformité des marchés.',
      'Il prépare directement aux fonctions de Personne Responsable des Marchés Publics (PRMP), spécialiste en passation des marchés et auditeur commande publique.',
    ],
    curriculumPillars: [
      {
        title: 'Procédures Avancées & Bailleurs Internationaux',
        topics: [
          'Directives UEMOA, Code des marchés du Bénin et régulation ARMP/DNCMP',
          'Règlements de passation des marchés des bailleurs (Banque mondiale, BAD, UE)',
          'Systèmes de passation électronique et marchés durables',
        ],
      },
      {
        title: 'Montages Complexes, PPP & Contrats FIDIC',
        topics: [
          'Concessions, Partenariats Public-Privé (PPP) et délégations de service public',
          'Gestion des contrats complexes de travaux (conditions FIDIC), avenants et pénalités',
          'Analyse financière des offres anormalement basses et garanties',
        ],
      },
      {
        title: 'Audit, Contentieux & Gouvernance des Achats',
        topics: [
          'Audit de conformité et de performance de la commande publique',
          'Contentieux de la passation et règlement amiable ou arbitral de l’exécution',
          'Mémoire professionnel d’expertise',
        ],
      },
    ],
    debouches: [
      'Personne Responsable des Marchés Publics (PRMP) ou membre de cellule de contrôle',
      'Spécialiste en passation des marchés (SPM) sur projets financés par les bailleurs',
      'Auditeur(trice) ou contrôleur(euse) de la commande publique',
      'Directeur(trice) des achats et des appels d’offres dans le secteur BTP/industriel',
    ],
    requiredDocuments: [...OFFICIAL_MASTER_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Masters (BAC+5)',
  },
  {
    slug: 'master-journalisme',
    code: 'M‑JL',
    title: 'Master Journalisme',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Commerce & Communication',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Journalisme, Communication, Lettres, Droit, Sciences politiques ou expérience médias.',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · M1 : 914 000 F (anciens) ou 964 000 F (nouveaux) ; M2 : 1 064 000 F (anciens) ou 1 164 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Journalisme d’investigation, direction éditoriale et médias numériques',
    campusesNote:
      'Proposé sur Cotonou / Abomey-Calavi et à distance via hecm-elearning.net.',
    imageSrc: '/assets/formations/master-journalisme.jpg',
    altText: 'Salle de rédaction audiovisuelle en direct pour le Master Journalisme',
    imageCaption: 'Enquête approfondie, direction éditoriale, data-journalisme et production audiovisuelle.',
    excerpt:
      'Conduire des enquêtes d’investigation multi-supports, diriger des rédactions et piloter l’innovation éditoriale des médias.',
    overview: [
      'Le Master Journalisme forme des rédacteurs en chef adjoints, journalistes d’investigation, producteurs éditoriaux et responsables de contenu capables de diriger l’information à l’ère du numérique et de l’audiovisuel multiplateforme.',
      'Le cursus approfondit les techniques d’enquête de fond et de data-journalisme, l’économie et le management des entreprises de presse, la déontologie avancée et la production documentaire.',
      'Les séminaires associent professionnels reconnus des rédactions et docteurs en sciences de l’information et de la communication.',
    ],
    curriculumPillars: [
      {
        title: 'Investigation, Data & Fact-Checking',
        topics: [
          'Méthodologie du grand reportage et du journalisme d’investigation économique/social',
          'Data-journalisme, sources ouvertes (OSINT) et visualisation de données',
          'Vérification de l’information, désinformation et sécurité des sources',
        ],
      },
      {
        title: 'Direction Éditoriale & Économie des Médias',
        topics: [
          'Ligne éditoriale, management de rédaction et modèles économiques numériques',
          'Droit avancé de la communication, régulation (HAAC) et protection juridique',
          'Stratégie éditoriale audiovisuelle et plateformes sociales',
        ],
      },
      {
        title: 'Production Documentaire & Mémoire',
        topics: [
          'Conception et réalisation de dossiers multimédias ou documentaires TV/radio',
          'Communication de crise et relations médias de haut niveau',
          'Mémoire professionnel ou enquête de fin d’études soutenue devant jury',
        ],
      },
    ],
    debouches: [
      'Rédacteur(trice) en chef, secrétaire général(e) de rédaction ou chef d’édition',
      'Journaliste d’investigation ou grand reporter (TV, radio, presse écrite/web)',
      'Responsable éditorial(e) ou producteur(trice) de contenus institutionnels et médias',
      'Directeur(trice) de la communication institutionnelle et relations presse',
    ],
    requiredDocuments: [...OFFICIAL_MASTER_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Masters (BAC+5)',
  },
  {
    slug: 'master-transport-logistique',
    code: 'M‑TL',
    title: 'Master Transport et Logistique',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Gestion & Finance',
    tuitionCategory: 'tertiaire',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Présentiel (cours du soir) ou e-learning (hecm-elearning.net)',
    prerequisites:
      'Licence (BAC+3) en Transport et Logistique, Commerce international, Gestion ou Ingénierie.',
    tuitionSummary:
      'Droit d’inscription 35 000 F CFA · M1 : 914 000 F (anciens) ou 964 000 F (nouveaux) ; M2 : 1 064 000 F (anciens) ou 1 164 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Supply chain stratégique, corridors portuaires UEMOA et réseau CCIB',
    campusesNote:
      'Cours du soir sur Cotonou (Jéricho, Akpakpa), Calavi, pôles régionaux et hecm-elearning.net.',
    imageSrc: '/assets/formations/master-transport-logistique.jpg',
    altText: 'Entrepôt logistique moderne à rayonnages grande hauteur pour le Master Supply Chain',
    imageCaption: 'Direction Supply Chain, opérations portuaires et fret international en Afrique de l’Ouest.',
    excerpt:
      'Diriger la supply chain globale, optimiser les chaînes portuaires et douanières et piloter les corridors logistiques ouest-africains.',
    overview: [
      'Au carrefour des échanges portuaires du Port Autonome de Cotonou et des corridors vers le Niger, le Burkina Faso et le Nigeria, le Master Transport et Logistique forme des directeurs logistiques et experts supply chain.',
      'Le cursus approfondit la stratégie achats et approvisionnements internationaux, le droit maritime et multimodal, l’optimisation des plateformes portuaires et aéroportuaires, la performance douanière et les systèmes d’information logistiques (ERP/WMS).',
      'Le format soir et e-learning accueille à la fois des professionnels en activité chez les transitaires/armateurs et des titulaires de Licence TL.',
    ],
    curriculumPillars: [
      {
        title: 'Supply Chain Stratégique & Achats Globaux',
        topics: [
          'Ingénierie de la chaîne logistique globale, S&OP et pilotage des coûts complets',
          'Stratégie achats internationaux, gestion des risques fournisseurs et Incoterms',
          'Systèmes d’information supply chain (ERP, WMS, TMS) et traçabilité',
        ],
      },
      {
        title: 'Opérations Portuaires, Fret & Douanes',
        topics: [
          'Économie portuaire, manutention, consignation et corridors de transit CEDEAO',
          'Droit maritime, aérien et contentieux des transports internationaux',
          'Régimes douaniers économiques, opérateur économique agréé (OEA) et conformité',
        ],
      },
      {
        title: 'Performance Durable & Mémoire',
        topics: [
          'Logistique verte, gestion des entrepôts automatisés et indicateurs KPI',
          'Montage de projets d’infrastructures logistiques et portuaires',
          'Mémoire professionnel appliqué',
        ],
      },
    ],
    debouches: [
      'Directeur(trice) ou responsable Supply Chain et logistique industrielle',
      'Responsable opérations portuaires, transit international et douane',
      'Directeur(trice) des achats et approvisionnements stratégiques',
      'Consultant(e) en optimisation des flux de transport et entreposage',
    ],
    requiredDocuments: [...OFFICIAL_MASTER_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Masters (BAC+5)',
  },
  {
    slug: 'master-analyses-biomedicales',
    code: 'M‑AB',
    title: 'Master Analyses Biomédicales (Cours du Jour & Soir)',
    cycle: 'Master (BAC+5)',
    enrolCycleId: 'master',
    domain: 'Sciences & Technologies',
    tuitionCategory: 'industrielle',
    duration: '2 ans (4 semestres · M1 & M2)',
    schedule: 'Cours du jour et cours du soir avec séminaires avancés de laboratoire',
    prerequisites:
      'Licence (BAC+3) en Analyses Biomédicales, Biologie médicale, Biochimie ou Sciences de la santé.',
    tuitionSummary:
      'Droit d’inscription 65 000 F CFA · M1 : 914 000 F (anciens) ou 964 000 F (nouveaux) ; M2 : 1 064 000 F (anciens) ou 1 164 000 F CFA (nouveaux).',
    accreditation:
      'Système LMD (MESRS / CAMES) · Encadrement doctoral, assurance qualité ISO 15189 et équipements LACQE',
    campusesNote:
      'Dispensé en cours du jour et du soir sur les campus habilités dotés de plateaux scientifiques.',
    imageSrc: '/assets/formations/master-analyses-biomedicales.jpg',
    altText: 'Automates d’analyse clinique dans un laboratoire médical moderne',
    imageCaption: 'Biologie moléculaire, assurance qualité ISO 15189 et direction technique de laboratoire.',
    excerpt:
      'Superviser la validation biologique et l’assurance qualité ISO 15189 des laboratoires médicaux en cours du jour ou du soir.',
    overview: [
      'Mentionné explicitement sur la brochure officielle HECM en cours du jour et du soir, le Master Analyses Biomédicales permet aux techniciens supérieurs et licenciés de biologie clinique d’accéder aux responsabilités d’encadrement et d’ingénierie diagnostique.',
      'Le programme approfondit la biologie moléculaire et le diagnostic avancé, l’hématologie-immunologie spécialisée, le management de la qualité en laboratoire de biologie médicale (norme ISO 15189) et la biosécurité.',
      'Adossé à l’encadrement doctoral de HECM et aux protocoles du pôle analytique LACQE, il prépare un mémoire expérimental ou clinique de haut niveau.',
    ],
    curriculumPillars: [
      {
        title: 'Biologie Clinique & Moléculaire Avancée',
        topics: [
          'Techniques de biologie moléculaire (PCR), immunologie et génétique diagnostique',
          'Biochimie métabolique spécialisée et hématologie approfondie',
          'Microbiologie clinique avancée et résistance aux antimicrobiens',
        ],
      },
      {
        title: 'Assurance Qualité (ISO 15189) & Métrologie',
        topics: [
          'Norme ISO 15189, accréditation des laboratoires et contrôle qualité analytique',
          'Validation des méthodes analytiques et métrologie des équipements',
          'Biosécurité, gestion des risques biologiques et audit qualité',
        ],
      },
      {
        title: 'Direction de Laboratoire & Recherche',
        topics: [
          'Biostatistiques, épidémiologie appliquée et veille scientifique',
          'Gestion économique et logistique des laboratoires et réactifs',
          'Mémoire expérimental ou clinique et soutenance publique',
        ],
      },
    ],
    debouches: [
      'Ingénieur(e) ou responsable technique d’assurance qualité en laboratoire biomédical',
      'Superviseur(euse) de laboratoire hospitalier, clinique privée ou de recherche',
      'Spécialiste d’application clinique et métrologie biomédicale',
      'Chargé(e) d’études en santé publique et surveillance épidémiologique',
    ],
    requiredDocuments: [...OFFICIAL_MASTER_DOSSIER],
    sourceLabel: 'Brochure officielle HECM 2026–2027 · Masters (Jour & Soir)',
  },
];
