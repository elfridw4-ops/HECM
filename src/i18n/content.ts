export type Locale = 'fr' | 'en';

export interface CampusItem {
  id: string;
  name: string;
  city: string;
  address: string;
  statusNote: string;
  confirmed: boolean;
  /** Coordinates normalized to Benin SVG viewBox (0..400 x 0..540) */
  svgX: number;
  svgY: number;
}

export interface ProgrammeCardData {
  id: string;
  title: string;
  tagline: string;
  durationLabel: string;
  durationValue: string;
  fieldsLabel: string;
  fieldsValue: string;
  feesLabel: string;
  feesValue: string;
  ctaLabel: string;
  details: string[];
  outcomes: string[];
}

export interface NewsArticleData {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  fullText: string[];
  isLead?: boolean;
  imageSrc: string;
  altText: string;
}

export interface VoiceVideoData {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  youtubeId: string | null;
  altText: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  header: {
    skipToContent: string;
    navItems: Array<{ id: string; href: string; label: string; note?: string }>;
    enrolCta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    langSwitchLabel: string;
  };
  hero: {
    kicker: string;
    titleLines: [string, string];
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: Array<{ value: string; label: string }>;
    graphicAlt: string;
  };
  passport: {
    kicker: string;
    title: string;
    intro: string;
    steps: Array<{
      index: string;
      badge: string;
      title: string;
      description: string;
      stampTop: string;
      stampWord: string;
      scrollTarget: number;
    }>;
    primaryCta: string;
    secondaryCta: string;
    progressLabel: string;
    notebookHeader: string;
    notebookSubtitle: string;
    finalSealLabel: string;
  };
  formations: {
    kicker: string;
    title: string;
    catalogNote: string;
    cards: ProgrammeCardData[];
  };
  admissions: {
    kicker: string;
    title: string;
    intro: string;
    steps: Array<{ num: string; title: string; description: string }>;
    feeLabel: string;
    feeValue: string;
    calendarLabel: string;
    calendarValue: string;
    primaryCta: string;
    secondaryCta: string;
  };
  campus: {
    kicker: string;
    title: string;
    adminNote: string;
    mapAriaLabel: string;
    registerHeading: string;
    items: CampusItem[];
  };
  voices: {
    kicker: string;
    title: string;
    privacyNote: string;
    playLabel: string;
    items: VoiceVideoData[];
  };
  news: {
    kicker: string;
    title: string;
    readLabel: string;
    allNewsLabel: string;
    archiveNote: string;
    articles: NewsArticleData[];
  };
  footer: {
    tagline: string;
    columns: Array<{
      id: string;
      title: string;
      links: Array<{ label: string; href: string; action?: 'enrol' | 'legal' | 'programme' | 'adviser' }>;
    }>;
    legalLinks: Array<{ id: 'privacy' | 'legal'; label: string }>;
    copyright: string;
  };
  modals: {
    close: string;
    enrolTitle: string;
    enrolSubtitle: string;
    adviserTitle: string;
    adviserSubtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    cycleLabel: string;
    campusLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitEnrol: string;
    submitEnrolLoading: string;
    submitAdviser: string;
    submitAdviserLoading: string;
    enrolSuccessTitle: string;
    enrolSuccessBody: string;
    adviserSuccessTitle: string;
    adviserSuccessBody: string;
    referenceLabel: string;
    privacyTitle: string;
    privacyBody: string[];
    legalTitle: string;
    legalBody: string[];
    youtubeNotice: string;
    openChannelLabel: string;
    programmeModalOutcomes: string;
    programmeModalModules: string;
  };
}

export const CAMPUSES_BENIN: CampusItem[] = [
  {
    id: 'akpakpa',
    name: 'Campus Akpakpa',
    city: 'Cotonou',
    address: 'Quartier Akpakpa · Adresse complète à confirmer',
    statusNote: 'Adresse de rue en cours de vérification',
    confirmed: false,
    svgX: 217,
    svgY: 465,
  },
  {
    id: 'cadjehoun',
    name: 'Campus Cadjèhoun',
    city: 'Cotonou',
    address: 'Quartier Cadjèhoun · 01 BP 3842 Cotonou (siège)',
    statusNote: 'Boîte postale commune aux campus',
    confirmed: true,
    svgX: 204,
    svgY: 465,
  },
  {
    id: 'calavi',
    name: 'Campus Abomey-Calavi',
    city: 'Abomey-Calavi',
    address: 'Axe universitaire · Adresse exacte à confirmer',
    statusNote: 'Coordonnées exactes à valider',
    confirmed: false,
    svgX: 200,
    svgY: 453,
  },
  {
    id: 'porto-novo',
    name: 'Campus Porto-Novo',
    city: 'Porto-Novo',
    address: 'Centre-ville · Adresse exacte à confirmer',
    statusNote: 'Coordonnées exactes à valider',
    confirmed: false,
    svgX: 227,
    svgY: 455,
  },
  {
    id: 'bohicon',
    name: 'Campus Bohicon',
    city: 'Bohicon',
    address: 'Zou · Adresse exacte à confirmer',
    statusNote: 'Coordonnées exactes à valider',
    confirmed: false,
    svgX: 184,
    svgY: 404,
  },
  {
    id: 'lokossa',
    name: 'Campus Lokossa',
    city: 'Lokossa',
    address: 'Mono · Adresse exacte à confirmer',
    statusNote: 'Coordonnées exactes à valider',
    confirmed: false,
    svgX: 161,
    svgY: 448,
  },
  {
    id: 'parakou',
    name: 'Campus Parakou',
    city: 'Parakou',
    address: 'Borgou · Adresse exacte à confirmer',
    statusNote: 'Coordonnées exactes à valider',
    confirmed: false,
    svgX: 223,
    svgY: 247,
  },
];

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  fr: {
    meta: {
      title: 'HECM — École Leader | Commencez ici. Continuez partout.',
      description:
        'Formations Licence et Master orientées emploi au Bénin, inscription en ligne et parcours Passeport HECM depuis 1999.',
    },
    header: {
      skipToContent: 'Aller au contenu',
      navItems: [
        { id: 'formations', href: '#formations', label: 'Formations' },
        { id: 'admissions', href: '#admissions', label: 'Admissions' },
        { id: 'campus', href: '#campus', label: 'Campus' },
        {
          id: 'international',
          href: '#passeport',
          label: 'International',
          note: 'Rubrique en cours de consolidation',
        },
        { id: 'actualites', href: '#actualites', label: 'Actualités' },
      ],
      enrolCta: 'S’inscrire',
      openMenuLabel: 'Ouvrir le menu de navigation',
      closeMenuLabel: 'Fermer le menu de navigation',
      langSwitchLabel: 'Changer de langue',
    },
    hero: {
      kicker: 'HECM — École Leader',
      titleLines: ['Commencez ici.', 'Continuez partout.'],
      subtitle:
        'Des formations orientées emploi, une inscription en ligne, et un parcours pensé pour vous mener plus loin.',
      primaryCta: 'S’inscrire maintenant',
      secondaryCta: 'Voir les formations',
      stats: [
        { value: '25+', label: 'années d’existence (depuis 1999)' },
        { value: '50 000+', label: 'apprenants formés' },
        { value: '07–10', label: 'campus au Bénin (à confirmer)' },
        { value: '25+', label: 'programmes annoncés' },
      ],
      graphicAlt:
        'Composition institutionnelle HECM — École Leader sur fond Vert Nuit avec motif de rosace du Passeport.',
    },
    passport: {
      kicker: 'Passeport HECM',
      title: 'Un parcours, pas seulement un diplôme.',
      intro:
        'Chaque étape de votre parcours est validée, de la Licence à votre premier poste.',
      steps: [
        {
          index: '01',
          badge: 'Étape 01 · Bénin',
          title: 'Licence.',
          description:
            'Une formation orientée emploi, au plus près de chez vous.',
          stampTop: 'VALIDÉ · ÉTAPE 01',
          stampWord: 'LICENCE',
          scrollTarget: 0.32,
        },
        {
          index: '02',
          badge: 'Étape 02 · Réseau',
          title: 'Stage ou alternance.',
          description:
            'Entreprises et partenaires, dès le premier cycle.',
          stampTop: 'VALIDÉ · ÉTAPE 02',
          stampWord: 'STAGE',
          scrollTarget: 0.5,
        },
        {
          index: '03',
          badge: 'Étape 03 · International',
          title: 'Master ou mobilité.',
          description:
            'Poursuivre ses études, ici ou à l’étranger.',
          stampTop: 'VALIDÉ · ÉTAPE 03',
          stampWord: 'MASTER',
          scrollTarget: 0.68,
        },
        {
          index: '04',
          badge: 'Étape 04 · Carrière',
          title: 'Premier poste.',
          description:
            'L’insertion, le réseau des anciens et la suite.',
          stampTop: 'VALIDÉ · ÉTAPE 04',
          stampWord: 'CARRIÈRE',
          scrollTarget: 0.86,
        },
      ],
      primaryCta: 'S’inscrire maintenant',
      secondaryCta: 'Voir les formations',
      progressLabel: 'Progression du passeport HECM',
      notebookHeader: 'CARNET DE PARCOURS',
      notebookSubtitle: 'Haute École de Commerce et de Management · Bénin',
      finalSealLabel: 'Parcours validé · Sceau officiel HECM',
    },
    formations: {
      kicker: 'Formations',
      title: 'Trouvez la formation qui mène quelque part.',
      catalogNote:
        'La liste détaillée des spécialités par campus est publiée après confirmation annuelle du secrétariat académique.',
      cards: [
        {
          id: 'licence',
          title: 'Licence',
          tagline:
            'Le premier cycle, bâti sur les compétences attendues par les entreprises.',
          durationLabel: 'Durée',
          durationValue: '3 ans (6 semestres · à confirmer par filière)',
          fieldsLabel: 'Domaines',
          fieldsValue: 'Commerce, Gestion, Finance, Informatique, Droit',
          feesLabel: 'Frais',
          feesValue: 'Droit d’inscription 35 000 F CFA (scolarité à valider)',
          ctaLabel: 'Découvrir les parcours',
          details: [
            'Tronc commun méthodologique et outils professionnels dès la L1.',
            'Projets appliqués et mise en situation professionnelle encadrée.',
            'Stage obligatoire intégré au cursus avant la soutenance de fin de cycle.',
          ],
          outcomes: [
            'Insertion directe sur des fonctions opérationnelles',
            'Poursuite en Master professionnel ou mobilité académique',
          ],
        },
        {
          id: 'master',
          title: 'Master',
          tagline:
            'Se spécialiser et viser un poste de responsabilité.',
          durationLabel: 'Durée',
          durationValue: '2 ans (4 semestres · à confirmer par filière)',
          fieldsLabel: 'Domaines',
          fieldsValue: 'Management, Audit, Marketing stratégique, Systèmes d’information',
          feesLabel: 'Frais',
          feesValue: 'Grille tarifaire à confirmer auprès de l’administration',
          ctaLabel: 'Découvrir les parcours',
          details: [
            'Séminaires animés par des praticiens et enseignants permanents.',
            'Études de cas sectorielles ancrées dans le tissu économique ouest-africain.',
            'Mémoire professionnel et accompagnement vers les fonctions d’encadrement.',
          ],
          outcomes: [
            'Postes de cadre, chef de projet, auditeur ou analyste',
            'Accès au réseau des diplômés et partenaires entreprises',
          ],
        },
        {
          id: 'toutes',
          title: 'Toutes les filières',
          tagline:
            'Plus de 25 programmes annoncés pour répondre aux besoins du marché.',
          durationLabel: 'Durée',
          durationValue: 'Parcours Licence & Master (à renseigner par filière)',
          fieldsLabel: 'Domaines',
          fieldsValue: 'Catalogue complet en cours de consolidation officielle',
          feesLabel: 'Frais',
          feesValue: 'À valider selon le cycle et le campus d’affectation',
          ctaLabel: 'Découvrir les parcours',
          details: [
            'La liste exhaustive et les maquettes pédagogiques actualisées sont communiquées par le secrétariat général.',
            'Les filtres par domaine seront activés dès validation officielle du répertoire complet.',
          ],
          outcomes: [
            'Orientation personnalisée avec un conseiller d’admission',
            'Pré-inscription en ligne ouverte pour la prochaine rentrée',
          ],
        },
      ],
    },
    admissions: {
      kicker: 'Admissions',
      title: 'Quatre étapes, un seul parcours.',
      intro:
        'Comme dans les grandes universités : on sait quoi faire, dans quel ordre, et combien cela coûte.',
      steps: [
        {
          num: '01',
          title: 'Choisir sa filière.',
          description:
            'Comparer les parcours, les durées et les débouchés.',
        },
        {
          num: '02',
          title: 'Préparer son dossier.',
          description:
            'Les pièces à fournir, listées une fois, clairement.',
        },
        {
          num: '03',
          title: 'S’inscrire en ligne.',
          description:
            'Le portail d’inscription, accessible depuis chaque page.',
        },
        {
          num: '04',
          title: 'Rejoindre la rentrée.',
          description:
            'Accueil, intégration et début des cours.',
        },
      ],
      feeLabel: 'Droit d’inscription',
      feeValue: '35 000 F CFA (tarif de référence à valider)',
      calendarLabel: 'Calendrier',
      calendarValue: 'Dates de rentrée à confirmer par le secrétariat',
      primaryCta: 'S’inscrire en ligne',
      secondaryCta: 'Parler à un conseiller',
    },
    campus: {
      kicker: 'Campus',
      title: 'Près de chez vous, partout au Bénin.',
      adminNote:
        'Note d’inventaire : 7 implantations figurent au registre courant (10 annoncées sur d’autres supports). Seules les localités identifiées sont listées ci-dessus ; les adresses de rue exactes seront affichées après confirmation du siège (01 BP 3842 Cotonou).',
      mapAriaLabel: 'Carte géographique du Bénin présentant les campus HECM',
      registerHeading: 'Registre des campus au Bénin',
      items: CAMPUSES_BENIN,
    },
    voices: {
      kicker: 'Voix de l’école',
      title: 'Voyez l’école vivre.',
      privacyNote:
        'Lecture protégée : le lecteur YouTube ne se charge qu’au clic sur « Lire ».',
      playLabel: 'Lire',
      items: [
        {
          id: 'journee-integration',
          title: 'Journée d’intégration — 19ème édition',
          subtitle: 'Accueil des nouveaux étudiants, découvertes des parcours et vie associative.',
          duration: 'Vidéo 01',
          youtubeId: 'exncmWZexro',
          altText: 'Aperçu vidéo : HECM — Journée d’intégration 19ème édition',
        },
        {
          id: 'soiree-excellence',
          title: 'Soirée de l’Excellence — 19ème édition',
          subtitle: 'Mise à l’honneur des majors de promotion et du réseau des diplômés.',
          duration: 'Vidéo 02',
          youtubeId: 'jnQbhPRzCjg',
          altText: 'Aperçu vidéo : HECM — 19ème édition de la Soirée de l’Excellence',
        },
        {
          id: 'campus-porto-novo',
          title: 'Campus de Porto-Novo',
          subtitle: 'Immersion au sein des infrastructures académiques de l’École Leader à Porto-Novo.',
          duration: 'Vidéo 03',
          youtubeId: 'xKM3KOu0iAw',
          altText: 'Aperçu vidéo : Campus HECM Porto-Novo',
        },
      ],
    },
    news: {
      kicker: 'Actualités',
      title: 'Ce qui se passe à HECM.',
      readLabel: 'Lire',
      allNewsLabel: 'Toutes les actualités',
      archiveNote:
        'Dépêches issues du site institutionnel (mai 2024) dans l’attente des prochaines publications du secrétariat.',
      articles: [
        {
          id: 'soiree-hecm-24',
          isLead: true,
          title: '24ème édition de la soirée HECM',
          date: 'Mai 2024',
          category: 'Vie étudiante',
          excerpt:
            'Étudiants, anciens diplômés et partenaires se sont réunis pour célébrer la 24ème édition annuelle de la soirée HECM.',
          imageSrc: '/assets/actualites/24eme-edition-soiree-hecm.jpg',
          altText: 'Célébration du jubilé d’argent 1999-2024 et 24ème édition de la soirée HECM',
          fullText: [
            'La 24ème édition de la soirée HECM a rassemblé les promotions en cours, le corps enseignant et les représentants du tissu économique béninois autour d’un temps fort de cohésion et de valorisation des talents.',
            'Cet événement annuel met en lumière les projets portés par les associations étudiantes et renforce le lien entre les campus et les anciens diplômés.',
          ],
        },
        {
          id: 'recrutement-docteurs',
          title: 'Recrutement d’enseignants permanents : deux jeunes docteurs',
          date: 'Mai 2024',
          category: 'Corps professoral',
          excerpt:
            'L’établissement renforce son encadrement académique avec l’arrivée de deux jeunes docteurs au sein du corps permanent.',
          imageSrc: '/assets/actualites/recrutement-enseignants-docteurs.jpg',
          altText: 'Remise officielle de distinctions aux deux docteurs permanents recrutés à HECM',
          fullText: [
            'Dans le cadre du renforcement continu de la qualité pédagogique, HECM accueille deux nouveaux enseignants-chercheurs titulaires d’un doctorat pour accompagner les cycles Licence et Master.',
            'Leur intégration consolide l’encadrement des travaux de recherche appliquée et des mémoires de fin de cycle.',
          ],
        },
        {
          id: 'mobilisation-2m',
          title:
            'Les étudiants de l’École Leader mobilisent plus de 2 millions de FCFA',
          date: 'Mai 2024',
          category: 'Engagement',
          excerpt:
            'Une initiative solidaire pilotée par les étudiants de l’École Leader a permis de réunir plus de 2 millions de FCFA.',
          imageSrc: '/assets/actualites/mobilisation-etudiants-hecm.jpg',
          altText: 'Présentation à la presse de l’initiative solidaire menée avec HECM — École Leader',
          fullText: [
            'Portée par les représentants étudiants sur les différents campus, cette campagne de solidarité a dépassé les 2 millions de FCFA mobilisés grâce à l’implication collective des promotions.',
            'Cette action illustre la place accordée à la responsabilité citoyenne et à la conduite de projets concrets dès le premier cycle.',
          ],
        },
      ],
    },
    footer: {
      tagline: 'Former des leaders, depuis 1999.',
      columns: [
        {
          id: 'formations',
          title: 'Formations',
          links: [
            { label: 'Licence', href: '#formations' },
            { label: 'Master', href: '#formations' },
            { label: 'Toutes les filières', href: '#formations' },
          ],
        },
        {
          id: 'admissions',
          title: 'Admissions',
          links: [
            { label: 'Étapes', href: '#admissions' },
            { label: 'Calendrier', href: '#admissions' },
            { label: 'S’inscrire en ligne', href: '#admissions', action: 'enrol' },
          ],
        },
        {
          id: 'ecole',
          title: 'École',
          links: [
            { label: 'Présentation', href: '#passeport' },
            { label: 'Campus', href: '#campus' },
            { label: 'Actualités', href: '#actualites' },
          ],
        },
        {
          id: 'contact',
          title: 'Contact',
          links: [
            { label: 'Téléphone (à valider)', href: '#admissions', action: 'adviser' },
            { label: 'E-mail (à valider)', href: '#admissions', action: 'adviser' },
            { label: 'Webmail', href: '#admissions', action: 'adviser' },
          ],
        },
      ],
      legalLinks: [
        { id: 'privacy', label: 'Politique de confidentialité' },
        { id: 'legal', label: 'Mentions légales' },
      ],
      copyright: '© 1999–2026 HECM — École Leader. Tous droits réservés.',
    },
    modals: {
      close: 'Fermer',
      enrolTitle: 'Pré-inscription en ligne',
      enrolSubtitle:
        'Déposez votre demande de pré-inscription pour recevoir la liste des pièces justificatives et confirmer votre campus.',
      adviserTitle: 'Parler à un conseiller',
      adviserSubtitle:
        'Posez votre question sur les filières, le calendrier ou les droits d’inscription (35 000 F CFA à confirmer).',
      fullNameLabel: 'Nom et prénoms',
      fullNamePlaceholder: 'Ex. : Afiavi Kouassi',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'nom@exemple.bj',
      phoneLabel: 'Téléphone (Bénin / indicatif)',
      phonePlaceholder: '+229 01 00 00 00 00',
      cycleLabel: 'Cycle souhaité',
      campusLabel: 'Campus souhaité',
      messageLabel: 'Votre message ou question',
      messagePlaceholder: 'Précisez la filière envisagée ou votre niveau actuel…',
      submitEnrol: 'Envoyer la demande d’inscription',
      submitEnrolLoading: 'Enregistrement…',
      submitAdviser: 'Envoyer au conseiller',
      submitAdviserLoading: 'Enregistrement…',
      enrolSuccessTitle: 'Demande de pré-inscription enregistrée',
      enrolSuccessBody:
        'Votre dossier de pré-inscription a bien été pris en compte. Le secrétariat vous recontactera pour la validation des pièces.',
      adviserSuccessTitle: 'Message transmis',
      adviserSuccessBody:
        'Un conseiller pédagogique reprendra contact avec vous aux coordonnées indiquées.',
      referenceLabel: 'Référence',
      privacyTitle: 'Politique de confidentialité',
      privacyBody: [
        'Les données saisies dans les formulaires d’orientation et de pré-inscription sont utilisées exclusivement pour traiter votre demande académique auprès de HECM — École Leader.',
        'Conformément au cadre applicable au Bénin (déclaration APDP et validation juridique finale avant mise en production), ce texte constitue la version de cadrage institutionnel.',
      ],
      legalTitle: 'Mentions légales',
      legalBody: [
        'Éditeur : HECM — École Leader (Haute École de Commerce et de Management), fondée en 1999.',
        'Adresse postale du siège : 01 BP 3842 Cotonou, République du Bénin. Les coordonnées téléphoniques, e-mails officiels et textes réglementaires finaux sont en cours de validation par la direction et un conseil juridique local.',
      ],
      youtubeNotice:
        'Lecteur youtube-nocookie.com prêt : dès que l’identifiant officiel de la vidéo YouTube ou TikTok du campus est renseigné par l’administration, le flux vidéo se charge ici uniquement après ce clic.',
      openChannelLabel: 'Fermer l’aperçu vidéo',
      programmeModalOutcomes: 'Débouchés visés',
      programmeModalModules: 'Points clés du parcours',
    },
  },
  en: {
    meta: {
      title: 'HECM — École Leader | Start here. Go further.',
      description:
        'Career-focused Bachelor’s and Master’s programmes in Benin, online enrolment and HECM Passport pathway since 1999.',
    },
    header: {
      skipToContent: 'Skip to content',
      navItems: [
        { id: 'formations', href: '#formations', label: 'Programmes' },
        { id: 'admissions', href: '#admissions', label: 'Admissions' },
        { id: 'campus', href: '#campus', label: 'Campuses' },
        {
          id: 'international',
          href: '#passeport',
          label: 'International',
          note: 'Section awaiting official confirmation',
        },
        { id: 'actualites', href: '#actualites', label: 'News' },
      ],
      enrolCta: 'Enrol',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      langSwitchLabel: 'Switch language',
    },
    hero: {
      kicker: 'HECM — École Leader',
      titleLines: ['Start here.', 'Go further.'],
      subtitle:
        'Career-focused programmes, online enrolment, and a path designed to take you further.',
      primaryCta: 'Enrol now',
      secondaryCta: 'Explore programmes',
      stats: [
        { value: '25+', label: 'years of heritage (since 1999)' },
        { value: '50,000+', label: 'students trained' },
        { value: '07–10', label: 'campuses in Benin (TBC)' },
        { value: '25+', label: 'announced programmes' },
      ],
      graphicAlt:
        'HECM — École Leader institutional composition on Night Green with Passport rosette motif.',
    },
    passport: {
      kicker: 'HECM Passport',
      title: 'A pathway, not just a degree.',
      intro:
        'Every step of your journey is validated, from your Bachelor’s to your first job.',
      steps: [
        {
          index: '01',
          badge: 'Step 01 · Benin',
          title: 'Bachelor’s.',
          description: 'A career-focused programme, close to home.',
          stampTop: 'VALIDATED · STEP 01',
          stampWord: 'BACHELOR',
          scrollTarget: 0.32,
        },
        {
          index: '02',
          badge: 'Step 02 · Network',
          title: 'Internship or work-study.',
          description: 'Companies and partners, from the first cycle.',
          stampTop: 'VALIDATED · STEP 02',
          stampWord: 'INTERNSHIP',
          scrollTarget: 0.5,
        },
        {
          index: '03',
          badge: 'Step 03 · International',
          title: 'Master’s or mobility.',
          description: 'Continue your studies, here or abroad.',
          stampTop: 'VALIDATED · STEP 03',
          stampWord: 'MASTER’S',
          scrollTarget: 0.68,
        },
        {
          index: '04',
          badge: 'Step 04 · Career',
          title: 'First job.',
          description: 'Placement, the alumni network and what comes next.',
          stampTop: 'VALIDATED · STEP 04',
          stampWord: 'CAREER',
          scrollTarget: 0.86,
        },
      ],
      primaryCta: 'Enrol now',
      secondaryCta: 'Explore programmes',
      progressLabel: 'HECM Passport progress',
      notebookHeader: 'PATHWAY NOTEBOOK',
      notebookSubtitle: 'Haute École de Commerce et de Management · Benin',
      finalSealLabel: 'Pathway validated · Official HECM Seal',
    },
    formations: {
      kicker: 'Programmes',
      title: 'Find the programme that leads somewhere.',
      catalogNote:
        'Detailed specialisation lists per campus are published upon annual academic secretariat confirmation.',
      cards: [
        {
          id: 'licence',
          title: 'Bachelor’s',
          tagline:
            'The first cycle, built on the skills employers look for.',
          durationLabel: 'Duration',
          durationValue: '3 years (6 semesters · TBC per track)',
          fieldsLabel: 'Fields',
          fieldsValue: 'Business, Management, Finance, Computing, Law',
          feesLabel: 'Fees',
          feesValue: 'Registration fee 35,000 CFA francs (tuition TBC)',
          ctaLabel: 'Explore the pathways',
          details: [
            'Core business foundations and professional methodology from Year 1.',
            'Applied projects and supervised company assignments.',
            'Mandatory internship prior to final-year defence.',
          ],
          outcomes: [
            'Direct entry into operational business roles',
            'Progression to a professional Master’s or international mobility',
          ],
        },
        {
          id: 'master',
          title: 'Master’s',
          tagline:
            'Specialise and aim for a position of responsibility.',
          durationLabel: 'Duration',
          durationValue: '2 years (4 semesters · TBC per track)',
          fieldsLabel: 'Fields',
          fieldsValue: 'Management, Audit, Strategic Marketing, Information Systems',
          feesLabel: 'Fees',
          feesValue: 'Tuition schedule to be confirmed by administration',
          ctaLabel: 'Explore the pathways',
          details: [
            'Seminars led by senior practitioners and permanent faculty.',
            'Sector case studies rooted in the West African economy.',
            'Professional thesis and executive readiness coaching.',
          ],
          outcomes: [
            'Management, project lead, auditor or analyst positions',
            'Access to alumni and corporate partner networks',
          ],
        },
        {
          id: 'toutes',
          title: 'All programmes',
          tagline:
            'Over 25 programmes announced to meet market expectations.',
          durationLabel: 'Duration',
          durationValue: 'Bachelor’s & Master’s tracks (to be provided)',
          fieldsLabel: 'Fields',
          fieldsValue: 'Full directory pending official academic consolidation',
          feesLabel: 'Fees',
          feesValue: 'To be confirmed per cycle and campus',
          ctaLabel: 'Explore the pathways',
          details: [
            'The exhaustive syllabus directory is issued directly by the academic secretariat.',
            'Subject filters will be enabled once the verified track list is published.',
          ],
          outcomes: [
            'Personalised guidance with an admissions adviser',
            'Online pre-enrolment open for the upcoming intake',
          ],
        },
      ],
    },
    admissions: {
      kicker: 'Admissions',
      title: 'Four steps, one pathway.',
      intro:
        'As at leading universities: you know what to do, in what order, and what it costs.',
      steps: [
        {
          num: '01',
          title: 'Choose your programme.',
          description: 'Compare pathways, durations and outcomes.',
        },
        {
          num: '02',
          title: 'Prepare your file.',
          description: 'The documents required, listed once and clearly.',
        },
        {
          num: '03',
          title: 'Enrol online.',
          description: 'The enrolment portal, reachable from every page.',
        },
        {
          num: '04',
          title: 'Join the new term.',
          description: 'Welcome, integration and first classes.',
        },
      ],
      feeLabel: 'Registration fee',
      feeValue: '35,000 CFA francs (to be confirmed)',
      calendarLabel: 'Calendar',
      calendarValue: 'Intake dates to be provided by the secretariat',
      primaryCta: 'Enrol online',
      secondaryCta: 'Speak to an adviser',
    },
    campus: {
      kicker: 'Campuses',
      title: 'Close to you, across Benin.',
      adminNote:
        'Inventory note: 7 campuses are listed in the current register (10 mentioned on other pages). Exact street addresses will be published once confirmed by headquarters (01 BP 3842 Cotonou).',
      mapAriaLabel: 'Geographic map of Benin showing HECM campuses',
      registerHeading: 'Benin campus register',
      items: CAMPUSES_BENIN.map((c) => ({
        ...c,
        address: c.confirmed
          ? 'Cadjèhoun District · 01 BP 3842 Cotonou (HQ)'
          : `${c.city} · Exact street address to be confirmed`,
        statusNote: c.confirmed
          ? 'Shared postal box across campuses'
          : 'Street coordinates awaiting verification',
      })),
    },
    voices: {
      kicker: 'School voices',
      title: 'See the school come alive.',
      privacyNote:
        'Privacy-first playback: the YouTube player loads only when you click “Play”.',
      playLabel: 'Play',
      items: [
        {
          id: 'journee-integration',
          title: 'Integration Day — 19th Edition',
          subtitle: 'Welcoming incoming students, academic orientation and campus associations.',
          duration: 'Video 01',
          youtubeId: 'exncmWZexro',
          altText: 'Video preview: HECM — 19th Integration Day',
        },
        {
          id: 'soiree-excellence',
          title: 'Evening of Excellence — 19th Edition',
          subtitle: 'Honouring top graduating cohorts and connecting them with the alumni network.',
          duration: 'Video 02',
          youtubeId: 'jnQbhPRzCjg',
          altText: 'Video preview: HECM — 19th Evening of Excellence',
        },
        {
          id: 'campus-porto-novo',
          title: 'Porto-Novo Campus',
          subtitle: 'Inside the academic facilities of École Leader in Porto-Novo.',
          duration: 'Video 03',
          youtubeId: 'xKM3KOu0iAw',
          altText: 'Video preview: HECM Porto-Novo Campus',
        },
      ],
    },
    news: {
      kicker: 'News',
      title: 'What’s happening at HECM.',
      readLabel: 'Read',
      allNewsLabel: 'All news',
      archiveNote:
        'Dispatches archived from the institutional portal (May 2024) pending upcoming secretariat updates.',
      articles: [
        {
          id: 'soiree-hecm-24',
          isLead: true,
          title: '24th edition of the HECM Gala Evening',
          date: 'May 2024',
          category: 'Student life',
          excerpt:
            'Students, alumni and corporate partners gathered to celebrate the 24th annual HECM evening.',
          imageSrc: '/assets/actualites/24eme-edition-soiree-hecm.jpg',
          altText: 'HECM 1999-2024 silver jubilee and 24th edition Gala Evening celebration',
          fullText: [
            'The 24th edition of the HECM Evening brought together current cohorts, faculty and business leaders from Benin to celebrate academic achievement and community life.',
            'Each year, the event highlights student-led initiatives and strengthens ties between campuses and alumni.',
          ],
        },
        {
          id: 'recrutement-docteurs',
          title: 'Permanent faculty recruitment: two young PhD holders join HECM',
          date: 'May 2024',
          category: 'Faculty',
          excerpt:
            'The institution strengthens academic supervision with two newly appointed permanent PhD lecturers.',
          imageSrc: '/assets/actualites/recrutement-enseignants-docteurs.jpg',
          altText: 'Official presentation to the two permanent PhD faculty members at HECM',
          fullText: [
            'As part of its commitment to academic rigour, HECM has welcomed two permanent PhD-holding lecturers across its Bachelor’s and Master’s programmes.',
            'Their appointment reinforces applied research supervision and final-year thesis mentoring.',
          ],
        },
        {
          id: 'mobilisation-2m',
          title: 'École Leader students raise over 2 million CFA francs',
          date: 'May 2024',
          category: 'Community',
          excerpt:
            'A student-led solidarity drive at HECM raised more than 2 million CFA francs.',
          imageSrc: '/assets/actualites/mobilisation-etudiants-hecm.jpg',
          altText: 'Press briefing on the solidarity initiative led with HECM — École Leader',
          fullText: [
            'Organised by student representatives across campuses, the solidarity campaign exceeded 2 million CFA francs thanks to collective cohort mobilisation.',
            'The initiative reflects HECM’s emphasis on civic responsibility and hands-on project leadership from the first cycle.',
          ],
        },
      ],
    },
    footer: {
      tagline: 'Developing leaders since 1999.',
      columns: [
        {
          id: 'formations',
          title: 'Programmes',
          links: [
            { label: 'Bachelor’s', href: '#formations' },
            { label: 'Master’s', href: '#formations' },
            { label: 'All programmes', href: '#formations' },
          ],
        },
        {
          id: 'admissions',
          title: 'Admissions',
          links: [
            { label: 'Steps', href: '#admissions' },
            { label: 'Calendar', href: '#admissions' },
            { label: 'Enrol online', href: '#admissions', action: 'enrol' },
          ],
        },
        {
          id: 'ecole',
          title: 'School',
          links: [
            { label: 'About', href: '#passeport' },
            { label: 'Campuses', href: '#campus' },
            { label: 'News', href: '#actualites' },
          ],
        },
        {
          id: 'contact',
          title: 'Contact',
          links: [
            { label: 'Phone (TBC)', href: '#admissions', action: 'adviser' },
            { label: 'Email (TBC)', href: '#admissions', action: 'adviser' },
            { label: 'Webmail', href: '#admissions', action: 'adviser' },
          ],
        },
      ],
      legalLinks: [
        { id: 'privacy', label: 'Privacy policy' },
        { id: 'legal', label: 'Legal notice' },
      ],
      copyright: '© 1999–2026 HECM — École Leader. All rights reserved.',
    },
    modals: {
      close: 'Close',
      enrolTitle: 'Online Pre-Enrolment',
      enrolSubtitle:
        'Submit your pre-enrolment request to receive the required document checklist and campus confirmation.',
      adviserTitle: 'Speak to an adviser',
      adviserSubtitle:
        'Ask a question about programmes, intake dates or registration fees (35,000 CFA francs TBC).',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'e.g. Afiavi Kouassi',
      emailLabel: 'Email address',
      emailPlaceholder: 'name@example.bj',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+229 01 00 00 00 00',
      cycleLabel: 'Preferred cycle',
      campusLabel: 'Preferred campus',
      messageLabel: 'Your message or question',
      messagePlaceholder: 'Mention your target programme or current academic level…',
      submitEnrol: 'Submit enrolment request',
      submitEnrolLoading: 'Saving…',
      submitAdviser: 'Send to adviser',
      submitAdviserLoading: 'Saving…',
      enrolSuccessTitle: 'Pre-enrolment request saved',
      enrolSuccessBody:
        'Your pre-enrolment file has been recorded. The admissions secretariat will contact you to confirm required documents.',
      adviserSuccessTitle: 'Message sent',
      adviserSuccessBody:
        'An admissions adviser will get back to you using the contact details provided.',
      referenceLabel: 'Reference',
      privacyTitle: 'Privacy policy',
      privacyBody: [
        'Information submitted via orientation and pre-enrolment forms is used solely to process your academic inquiry at HECM — École Leader.',
        'In accordance with Benin data protection requirements (APDP declaration and local legal review prior to production launch), this notice reflects the institutional draft.',
      ],
      legalTitle: 'Legal notice',
      legalBody: [
        'Publisher: HECM — École Leader (Haute École de Commerce et de Management), founded in 1999.',
        'Headquarters postal address: 01 BP 3842 Cotonou, Republic of Benin. Official phone lines, email addresses and final statutory notices are pending local legal validation.',
      ],
      youtubeNotice:
        'youtube-nocookie.com privacy player ready: once the administration provides the official campus YouTube or TikTok video ID, playback loads here exclusively after this click.',
      openChannelLabel: 'Close video preview',
      programmeModalOutcomes: 'Target outcomes',
      programmeModalModules: 'Key pathway highlights',
    },
  },
};
