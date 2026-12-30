export type Locale = 'fr' | 'en';

export interface CampusItem {
  id: string;
  name: string;
  city: string;
  address: string;
  phone?: string;
  phoneHref?: string;
  imageSrc?: string;
  statusNote: string;
  confirmed: boolean;
  /** Coordonnées normalisées dans le viewBox SVG du Bénin (0..400 x 0..540) */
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
  isoDate: string;
  category: string;
  location: string;
  readTimeMinutes: number;
  author: string;
  excerpt: string;
  fullText: string[];
  pullQuote?: string;
  highlights: string[];
  isLead?: boolean;
  imageSrc: string;
  altText: string;
  imageCaption: string;
  sourceLabel: string;
}

export interface VoiceVideoData {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  date?: string;
  youtubeId: string | null;
  altText: string;
}

export interface ShortReelData {
  id: string;
  title: string;
  campus: string;
  tag: string;
  posterSrc: string;
  youtubeId: string;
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
      imageSrc: string;
      altText: string;
      photoCaption: string;
      proofHighlight: string;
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
    portalLabel: string;
    portalUrl: string;
    elearningLabel: string;
    elearningUrl: string;
    contactPhone: string;
    contactPhoneHref: string;
    contactEmail: string;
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
    closePlayerLabel: string;
    reelsTitle: string;
    tiktokBannerTitle: string;
    tiktokBannerNote: string;
    tiktokLinks: Array<{ label: string; href: string }>;
    reels: ShortReelData[];
    reportsTitle: string;
    channelLabel: string;
    channelUrl: string;
    items: VoiceVideoData[];
  };
  news: {
    kicker: string;
    title: string;
    readLabel: string;
    allNewsLabel: string;
    archiveNote: string;
    journalTitle: string;
    journalSubtitle: string;
    backToHomeLabel: string;
    backToJournalLabel: string;
    shareLabel: string;
    copiedLabel: string;
    keyTakeawaysTitle: string;
    relatedTitle: string;
    notFoundTitle: string;
    notFoundBody: string;
    emptyFilterBody: string;
    resetFilterLabel: string;
    articles: NewsArticleData[];
  };
  footer: {
    tagline: string;
    columns: Array<{
      id: string;
      title: string;
      links: Array<{
        label: string;
        href: string;
        action?: 'enrol' | 'legal' | 'programme' | 'adviser';
        external?: boolean;
      }>;
    }>;
    legalLinks: Array<{ id: 'privacy' | 'legal'; label: string }>;
    copyright: string;
    authorNote: string;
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
    id: 'jericho',
    name: 'Campus Jéricho',
    city: 'Cotonou (Siège)',
    address: 'Vons ORCA Deco Jéricho, 01 BP 3842 Cotonou',
    phone: '+229 01 95 42 41 71 / +229 01 21 32 48 89',
    phoneHref: 'tel:+2290195424171',
    imageSrc: '/assets/campus/jericho.jpg',
    statusNote: 'Siège social et campus mère',
    confirmed: true,
    svgX: 207.6,
    svgY: 463.8,
  },
  {
    id: 'akpakpa',
    name: 'Campus Akpakpa',
    city: 'Cotonou',
    address: 'Près de l’église Sainte-Thérèse de l’Enfant-Jésus',
    phone: '+229 01 63 63 05 60 / +229 01 63 63 05 59',
    phoneHref: 'tel:+2290163630560',
    imageSrc: '/assets/campus/akpakpa.jpg',
    statusNote: 'Campus officiel · hecm-afrique.net',
    confirmed: true,
    svgX: 210.7,
    svgY: 463.6,
  },
  {
    id: 'abomey-calavi',
    name: 'Campus Abomey-Calavi',
    city: 'Abomey-Calavi',
    address: 'Gbodjè, face aux 50 villas',
    phone: '+229 01 63 63 05 49 / +229 01 95 15 77 07',
    phoneHref: 'tel:+2290163630549',
    imageSrc: '/assets/campus/abomey-calavi.jpg',
    statusNote: 'Campus officiel · Brochure siège HECM',
    confirmed: true,
    svgX: 203.1,
    svgY: 457.7,
  },
  {
    id: 'atrokpocodji',
    name: 'Campus Atrokpocodji',
    city: 'Abomey-Calavi',
    address: 'Carrefour du Séminaire Saint-Jean-Eudes',
    phone: '+229 01 63 63 05 68 / +229 01 63 63 05 67',
    phoneHref: 'tel:+2290163630568',
    imageSrc: '/assets/campus/atrokpocodji.jpg',
    statusNote: 'Campus officiel · hecm-afrique.net',
    confirmed: true,
    svgX: 199.1,
    svgY: 460.9,
  },
  {
    id: 'porto-novo',
    name: 'Campus Porto-Novo',
    city: 'Porto-Novo',
    address: 'Quartier Avakpa',
    phone: '+229 01 63 63 05 51 / +229 01 95 15 02 45',
    phoneHref: 'tel:+2290163630551',
    imageSrc: '/assets/campus/porto-novo.jpg',
    statusNote: 'Campus officiel · hecm-afrique.net',
    confirmed: true,
    svgX: 223.0,
    svgY: 454.1,
  },
  {
    id: 'bohicon',
    name: 'Campus Bohicon',
    city: 'Bohicon',
    address: 'Face au Lycée Technique',
    phone: '+229 01 63 63 05 64 / +229 01 63 63 05 62',
    phoneHref: 'tel:+2290163630564',
    imageSrc: '/assets/campus/bohicon.jpg',
    statusNote: 'Campus officiel · hecm-afrique.net',
    confirmed: true,
    svgX: 182.1,
    svgY: 404.4,
  },
  {
    id: 'aplahoue',
    name: 'Campus Azovè (Aplahoué)',
    city: 'Azovè · Couffo',
    address: 'Houètognonhoué, Azovè (commune d’Aplahoué · Couffo)',
    phone: '+229 01 63 63 05 42',
    phoneHref: 'tel:+2290163630542',
    imageSrc: '/assets/campus/aplahoue.jpg',
    statusNote: '10e campus officiel inauguré le 30 sept. 2024 · Couffo & Mono',
    confirmed: true,
    svgX: 153.8,
    svgY: 422.3,
  },
  {
    id: 'parakou',
    name: 'Campus Parakou',
    city: 'Parakou',
    address: 'Quartier Wansirou',
    phone: '+229 01 95 96 44 97 / +229 01 63 63 05 58',
    phoneHref: 'tel:+2290195964497',
    imageSrc: '/assets/campus/parakou.jpg',
    statusNote: 'Campus officiel · hecm-afrique.net',
    confirmed: true,
    svgX: 223.1,
    svgY: 246.9,
  },
  {
    id: 'natitingou',
    name: 'Campus Natitingou',
    city: 'Natitingou',
    address: 'Département de l’Atacora',
    phone: '+229 01 63 63 05 36 / +229 01 55 50 66 68',
    phoneHref: 'tel:+2290163630536',
    imageSrc: '/assets/campus/natitingou.jpg',
    statusNote: 'Campus officiel · hecm-afrique.net',
    confirmed: true,
    svgX: 132.1,
    svgY: 176.3,
  },
  {
    id: 'kandi',
    name: 'Campus Kandi',
    city: 'Kandi',
    address: 'Département de l’Alibori',
    phone: '+229 01 63 63 05 55 / +229 01 63 63 05 53',
    phoneHref: 'tel:+2290163630555',
    imageSrc: '/assets/campus/kandi.jpg',
    statusNote: 'Campus officiel · hecm-afrique.net',
    confirmed: true,
    svgX: 245.5,
    svgY: 115.7,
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
        'Des formations orientées emploi, une inscription en ligne et un parcours pensé pour vous mener plus loin.',
      primaryCta: 'S’inscrire maintenant',
      secondaryCta: 'Voir les formations',
      stats: [
        { value: '25+', label: 'années d’existence (depuis 1999)' },
        { value: '50 000+', label: 'apprenants formés' },
        { value: '10', label: 'campus officiels au Bénin' },
        { value: '25 / 15', label: 'Licences (BAC+3) & spécialités Master (BAC+5)' },
      ],
      graphicAlt:
        'Trois étudiants de HECM — École Leader en chemise blanche et cravate rayée échangeant sur la galerie du campus au Bénin.',
    },
    passport: {
      kicker: 'Passeport HECM',
      title: 'Un parcours, pas seulement un diplôme.',
      intro:
        'Chaque étape est balisée sur nos campus et documentée jusqu’à l’insertion professionnelle.',
      steps: [
        {
          index: '01',
          badge: 'Étape 01 · Bénin',
          title: 'Licence.',
          description:
            'Une formation orientée emploi et certifiée (centre de test ICDL), au plus près de chez vous.',
          stampTop: 'VALIDÉ · ÉTAPE 01',
          stampWord: 'LICENCE',
          scrollTarget: 0.32,
          imageSrc: '/assets/passeport/etape-01-licence.jpg',
          altText: 'Étudiants en uniforme officiel HECM sur le campus au Bénin',
          photoCaption: 'Promotion de premier cycle sur les campus HECM au Bénin.',
          proofHighlight: '25 Licences · Centre de test ICDL · 10 campus',
        },
        {
          index: '02',
          badge: 'Étape 02 · Réseau',
          title: 'Stage ou alternance.',
          description:
            'Conventions école-entreprise (CCIB, ANPE, Orabank, ETE SA, Bookconekt, Agoualand, hôpitaux) et terrains de stages attestés dès le premier cycle (SOBEBRA, Port Autonome de Cotonou, CLCAM, Comtel).',
          stampTop: 'VALIDÉ · ÉTAPE 02',
          stampWord: 'STAGE',
          scrollTarget: 0.5,
          imageSrc: '/assets/passeport/etape-02-pratique.jpg',
          altText: 'Jeunes professionnels en séance de travail et d’immersion pratique encadrée en entreprise',
          photoCaption: 'Mise en pratique encadrée et immersion en entreprises et structures partenaires.',
          proofHighlight: 'ANPE & Orabank · SOBEBRA & PAC · Conventions 2021–2025',
        },
        {
          index: '03',
          badge: 'Étape 03 · International',
          title: 'Master ou mobilité.',
          description:
            'Master professionnel ou mobilité internationale avec l’Université Polytechnique de Shandong (Chine), ESDES Lyon Business School (France), le Collège Ellis (Canada) et l’IPSIC (Niger).',
          stampTop: 'VALIDÉ · ÉTAPE 03',
          stampWord: 'MASTER',
          scrollTarget: 0.68,
          imageSrc: '/assets/passeport/etape-03-mobilite.jpg',
          altText: 'Cohorte de six étudiants béninois de HECM en partance pour Shandong en Chine',
          photoCaption: 'Cohorte HECM — Université Polytechnique de Shandong (formule 1‑2‑1, août 2026).',
          proofHighlight: '15 spécialités Master · Chine · France · Canada · Niger',
        },
        {
          index: '04',
          badge: 'Étape 04 · Carrière',
          title: 'Premier poste.',
          description:
            'L’insertion, le réseau des anciens et l’accompagnement vers les fonctions d’encadrement.',
          stampTop: 'VALIDÉ · ÉTAPE 04',
          stampWord: 'CARRIÈRE',
          scrollTarget: 0.86,
          imageSrc: '/assets/passeport/etape-04-carriere.jpg',
          altText: 'Cadre en poste et pilotage de dossiers professionnels en bureau d’entreprise',
          photoCaption: 'Insertion en entreprise et accompagnement vers les fonctions d’encadrement.',
          proofHighlight: '50 000+ anciens formés · Encadrement doctoral · Depuis 1999',
        },
      ],
      primaryCta: 'S’inscrire maintenant',
      secondaryCta: 'Voir les formations',
      progressLabel: 'Étape sélectionnée',
      notebookHeader: 'PARCOURS VÉRIFIÉ',
      notebookSubtitle: 'Haute École de Commerce et de Management · Bénin',
      finalSealLabel: 'Parcours validé · Sceau officiel HECM',
    },
    formations: {
      kicker: 'Formations',
      title: 'Trouvez la formation qui mène quelque part.',
      catalogNote:
        'Cours en présentiel (jour et soir) ou en e-learning sur hecm-elearning.net. Centre de test ICDL accrédité (compétences numériques) et membre de la Chambre de Commerce et d’Industrie du Bénin (CCIB).',
      cards: [
        {
          id: 'licence',
          title: 'Licence',
          tagline:
            'Le premier cycle (25 Licences tertiaires & industrielles), bâti sur les compétences attendues par les entreprises.',
          durationLabel: 'Durée & mode',
          durationValue: '3 ans (BAC+3) · Présentiel jour/soir ou e-learning',
          fieldsLabel: 'Filières',
          fieldsValue: '14 filières tertiaires & 11 industrielles (droit, finance, génie civil, IT…)',
          feesLabel: 'Frais officiels 2026–2027',
          feesValue: 'Inscription 35 000 F (65k / 85k selon filière) · L1/L2 dès 365 000 F CFA/an',
          ctaLabel: 'Découvrir les 25 Licences',
          details: [
            'Tertiaires (14) : FCA, BFA, MCC, GRH, TL, EGP, TH, JL, AD, Sciences Juridiques & Politiques, Sciences Économiques, Collectivités Locales, Passation des Marchés, Relations Internationales.',
            'Industrielles (11) : Génie Informatique, RIT, Sécurité des Systèmes Informatiques, Contrôle Qualité & Génie Agroalimentaire, Analyses Biomédicales, Génie civil, Géomètre topographe, Génie électrique & Énergies renouvelables, Eau & assainissement, Hôtellerie & restauration, Froid & climatisation.',
            'Scolarité L1/L2 : 365 000 à 440 000 F CFA/an ; L3 : 640 000 à 770 000 F CFA (3 tranches : inscription, 02 déc., 02 fév.).',
          ],
          outcomes: [
            'Certification numérique ICDL et stage obligatoire intégré',
            'Insertion opérationnelle ou poursuite en Master / mobilité 1‑2‑1',
          ],
        },
        {
          id: 'master',
          title: 'Master',
          tagline:
            'Se spécialiser parmi 15 parcours professionnels et viser un poste de responsabilité.',
          durationLabel: 'Durée & mode',
          durationValue: '2 ans (BAC+5) · Présentiel soir (jour & soir en AB) ou e-learning',
          fieldsLabel: 'Spécialités',
          fieldsValue: 'Finance, Droit des Affaires, Économie, Marchés, Transport, Tourisme, IT…',
          feesLabel: 'Frais officiels 2026–2027',
          feesValue: 'M1 : 914 000 / 964 000 F · M2 : 1 064 000 / 1 164 000 F CFA (3 tranches)',
          ctaLabel: 'Découvrir les 15 spécialités',
          details: [
            'Finance, Management & Gouvernance : Audit et Contrôle de Gestion, Banque et Assurance, Fiscalité, GRH, Management des Projets, Droit des Affaires, Sciences Économiques, Gestion des Collectivités Locales, Passation des Marchés.',
            'Médias, Logistique, Tourisme & Sciences : Marketing Stratégique et Publicité, Journalisme, Transport et Logistique, Tourisme, Génie Informatique, Analyses Biomédicales (jour et soir).',
            'Encadrement par des docteurs permanents (recrutés dès 2017) et mémoire professionnel.',
          ],
          outcomes: [
            'Postes de cadre, chef de projet, juriste OHADA, fiscaliste ou ingénieur SI',
            'Réseau des anciens (50 000+ formés) et entreprises partenaires CCIB',
          ],
        },
        {
          id: 'toutes',
          title: 'Mobilité & e-learning',
          tagline:
            'Ouverture internationale, plateforme à distance (depuis avril 2020) et laboratoire LACQE.',
          durationLabel: 'Dispositif',
          durationValue: 'Formule 1‑2‑1 Chine · Plateforme hecm-elearning.net',
          fieldsLabel: 'Partenariat 2026',
          fieldsValue: 'Université Polytechnique de Shandong (robotique & informatique)',
          feesLabel: 'Orientation',
          feesValue: 'Conditions détaillées auprès du siège (Jéricho, Cotonou)',
          ctaLabel: 'Voir le dispositif complet',
          details: [
            'Programme international 1‑2‑1 : 1re année à HECM (fondamentaux, chinois, anglais), 2 ans à l’Université Polytechnique de Shandong (Chine), puis l’obtention du diplôme — première cohorte de 6 étudiants partie fin août 2026.',
            'Plateforme officielle hecm-elearning.net (opérationnelle depuis le 25 avril 2020) pour suivre les cours à distance.',
            'Laboratoire d’analyses des eaux LACQE inauguré fin 2025 pour la pratique scientifique et environnementale.',
          ],
          outcomes: [
            'Expérience internationale et double culture académique',
            'Suivi du parcours via AfricaWebStudent et portail d’inscription officiel',
          ],
        },
      ],
    },
    admissions: {
      kicker: 'Admissions',
      title: 'Quatre étapes, un seul parcours.',
      intro:
        'Comme dans les grandes universités : on sait quoi faire, dans quel ordre et combien cela coûte.',
      steps: [
        {
          num: '01',
          title: 'Choisir sa filière.',
          description:
            'Comparer les 25 Licences, 15 Masters, la formule e-learning et la mobilité 1‑2‑1.',
        },
        {
          num: '02',
          title: 'Préparer son dossier.',
          description:
            '2 photos d’identité, extrait d’acte de naissance légalisé et diplômes ou relevés de notes légalisés.',
        },
        {
          num: '03',
          title: 'S’inscrire en ligne.',
          description:
            'Dépôt sur le portail officiel HECM (AfricaWebStudent) ou pré-inscription rapide ci-dessous.',
        },
        {
          num: '04',
          title: 'Rejoindre la rentrée.',
          description:
            'Rentrées échelonnées 2026–2027 (L3 le 31 août, L2 le 14 sept., L1 le 12 oct., M2 le 19 oct., M1 le 26 oct.).',
        },
      ],
      feeLabel: 'Droits & scolarité 2026–2027',
      feeValue:
        'Inscription 35 000 F CFA (65 000 F en Hôtellerie-Restauration, Eau & Analyses Biomédicales ; 85 000 F en Génie Civil & Géomètre Topographe). L1/L2 dès 365 000 F/an en 3 tranches.',
      calendarLabel: 'Siège & calendrier',
      calendarValue: 'Vons ORCA Deco Jéricho, 01 BP 3842 Cotonou · Tranches : Inscr., 02 déc., 02 fév.',
      portalLabel: 'Portail officiel d’inscription',
      portalUrl: 'https://hecm.inscription.africawebstudent.net/',
      elearningLabel: 'Plateforme e-learning',
      elearningUrl: 'https://www.hecm-elearning.net',
      contactPhone: '+229 01 95 42 41 71 / +229 01 21 32 48 89',
      contactPhoneHref: 'tel:+2290195424171',
      contactEmail: 'contact@hecm-afrique.net',
      primaryCta: 'Pré-inscription rapide',
      secondaryCta: 'Parler à un conseiller',
    },
    campus: {
      kicker: 'Campus',
      title: 'Près de chez vous, partout au Bénin.',
      adminNote:
        'Les 10 campus modernes et leurs lignes directes proviennent du registre officiel et de la brochure 2026–2027.',
      mapAriaLabel: 'Carte géographique du Bénin présentant les 10 campus officiels HECM',
      registerHeading: 'Registre officiel des 10 campus HECM au Bénin',
      items: CAMPUSES_BENIN,
    },
    voices: {
      kicker: 'Voix de l’école',
      title: 'Voyez l’école vivre.',
      privacyNote:
        'Lecture protégée : les lecteurs vidéo ne se chargent qu’au clic sur « Lire ».',
      playLabel: 'Lire',
      closePlayerLabel: 'Fermer le lecteur',
      reelsTitle: 'Formats courts · L’énergie TikTok & campus',
      tiktokBannerTitle: 'L’esprit HECM sur TikTok',
      tiktokBannerNote:
        'Journées d’intégration, ambiance en uniforme et vie étudiante circulent chaque semaine sur TikTok.',
      tiktokLinks: [
        { label: '#hecm', href: 'https://www.tiktok.com/tag/hecm' },
        { label: '#ecoleleader', href: 'https://www.tiktok.com/tag/ecoleleader' },
        { label: '@hecmofficiel', href: 'https://www.tiktok.com/@hecmofficiel' },
        {
          label: 'Explorer sur TikTok',
          href: 'https://www.tiktok.com/search?q=HECM%20Ecole%20Leader%20Benin',
        },
      ],
      reels: [
        {
          id: 'reel-uniforme',
          title: 'Fierté & uniforme HECM',
          campus: 'Vie étudiante · Campus',
          tag: 'Ambiance',
          posterSrc: '/assets/voix/tiktok-uniforme.jpg',
          youtubeId: 'ST62m92uJaw',
          altText: 'Étudiants en chemise blanche et cravate rayée HECM chantant sur le campus',
        },
        {
          id: 'reel-abomey-bohicon',
          title: 'Journée d’intégration — Abomey & Bohicon',
          campus: 'Bohicon · Édition 2025',
          tag: 'Intégration',
          posterSrc: '/assets/voix/tiktok-integration-abomey.jpg',
          youtubeId: 'j-O8Sbi96fQ',
          altText: 'Ambiance festive lors de la journée d’intégration HECM à Abomey et Bohicon',
        },
        {
          id: 'reel-parakou',
          title: 'Journée d’intégration — HECM Parakou',
          campus: 'Parakou · Édition 2026',
          tag: 'Campus Nord',
          posterSrc: '/assets/voix/tiktok-integration-parakou.jpg',
          youtubeId: 'Hg1sVC2f3L8',
          altText: 'Temps fort de la journée d’intégration HECM Parakou 2026',
        },
        {
          id: 'reel-rentree-l1',
          title: 'Rentrée des Licences 1',
          campus: '10 campus · 2025–2026',
          tag: 'Rentrée',
          posterSrc: '/assets/voix/tiktok-rentree-l1.jpg',
          youtubeId: 'BxugsxKbQWI',
          altText: 'Rassemblement des nouveaux étudiants de Licence 1 dans la cour du campus HECM',
        },
      ],
      reportsTitle: 'Reportages & vie académique',
      channelLabel: 'Voir la chaîne YouTube officielle (@hecmofficiel5368)',
      channelUrl: 'https://www.youtube.com/@hecmofficiel5368',
      items: [
        {
          id: 'partenariat-shandong',
          title: 'Partenariat HECM — Université polytechnique de Shandong',
          subtitle: 'Présentation du programme de mobilité 1‑2‑1 vers la Chine (robotique et systèmes informatiques).',
          duration: 'Mobilité',
          date: 'Sept. 2026',
          youtubeId: 'EB2Yi1I3cY4',
          altText: 'Aperçu vidéo : Partenariat HECM — Université polytechnique de Shandong',
        },
        {
          id: 'laboratoire-lacqe',
          title: 'Inauguration du laboratoire LACQE',
          subtitle: 'Ouverture du laboratoire d’analyses des eaux au service des filières scientifiques et agroalimentaires.',
          duration: 'Campus',
          date: 'Déc. 2025',
          youtubeId: 'NHW1vj9w79A',
          altText: 'Aperçu vidéo : Inauguration du laboratoire LACQE à HECM',
        },
        {
          id: 'soiree-excellence-26',
          title: 'Soirée de l’Excellence — 26e édition',
          subtitle: 'Célébration annuelle des majors de promotion, des partenaires et du réseau HECM.',
          duration: 'Gala',
          date: 'Oct. 2025',
          youtubeId: 'qYo2CTRsoZA',
          altText: 'Aperçu vidéo : Soirée de l’Excellence HECM — 26e édition',
        },
        {
          id: 'journee-integration',
          title: 'Journée d’intégration — 19e édition',
          subtitle: 'Accueil des nouveaux étudiants, découverte des parcours et vie associative.',
          duration: 'Intégration',
          youtubeId: 'exncmWZexro',
          altText: 'Aperçu vidéo : HECM — Journée d’intégration 19e édition',
        },
        {
          id: 'soiree-excellence',
          title: 'Soirée de l’Excellence — 19e édition',
          subtitle: 'Mise à l’honneur des majors de promotion et du réseau des diplômés.',
          duration: 'Archive',
          youtubeId: 'jnQbhPRzCjg',
          altText: 'Aperçu vidéo : HECM — 19e édition de la Soirée de l’Excellence',
        },
        {
          id: 'campus-porto-novo',
          title: 'Campus de Porto-Novo',
          subtitle: 'Immersion au sein des infrastructures académiques de l’École Leader à Porto-Novo (Avakpa).',
          duration: 'Visite',
          youtubeId: 'xKM3KOu0iAw',
          altText: 'Aperçu vidéo : Campus HECM Porto-Novo',
        },
      ],
    },
    news: {
      kicker: 'Actualités',
      title: 'Ce qui se passe à HECM.',
      readLabel: 'Lire l’article',
      allNewsLabel: 'Toutes les actualités',
      archiveNote:
        'Journal numérique de HECM — Dépêches officielles, partenariats internationaux et vie des 10 campus au Bénin.',
      journalTitle: 'Le Journal de HECM',
      journalSubtitle:
        'Dépêches institutionnelles, vie étudiante, recrutement du corps professoral et ouverture internationale sur nos 10 campus.',
      backToHomeLabel: 'Accueil',
      backToJournalLabel: 'Toutes les actualités',
      shareLabel: 'Copier le lien de l’article',
      copiedLabel: 'Lien copié dans le presse-papiers',
      keyTakeawaysTitle: 'Points clés à retenir',
      relatedTitle: 'À lire également dans le journal',
      notFoundTitle: 'Dépêche introuvable',
      notFoundBody:
        'L’article demandé n’est pas disponible ou son adresse a été modifiée. Retrouvez l’ensemble des dépêches dans le journal de HECM.',
      emptyFilterBody:
        'Aucune dépêche publiée pour cette rubrique pour le moment.',
      resetFilterLabel: 'Afficher toutes les actualités',
      articles: [
        {
          id: 'soiree-hecm-24',
          isLead: true,
          title: '24e édition de la soirée HECM : un quart de siècle célébré avec les partenaires industriels',
          date: 'Mai 2024',
          isoDate: '2024-05-15',
          category: 'Vie étudiante',
          location: 'Cotonou, Bénin',
          readTimeMinutes: 3,
          author: 'Rédaction HECM — École Leader',
          excerpt:
            'Parrainée par Christian Mondjenagni (PDG d’ETE SA — eau minérale FIFA de Sainte Luce), la 24e soirée a réuni étudiants, diplômés et partenaires.',
          imageSrc: '/assets/actualites/24eme-edition-soiree-hecm.jpg',
          altText: 'Célébration du jubilé d’argent 1999-2024 et 24e édition de la soirée HECM',
          imageCaption:
            'Coupure du gâteau anniversaire lors de la célébration du jubilé d’argent 1999–2024 et de la 24e soirée HECM à Cotonou.',
          sourceLabel: 'hecm-afrique.net · Dépêche n°16',
          pullQuote:
            'Un quart de siècle au service de l’éducation supérieure, adossé à des engagements concrets de stages en entreprise pour nos promotions.',
          highlights: [
            'Parrainage officiel de M. Christian Mondjenagni, PDG d’ETE SA (eau minérale FIFA de Sainte Luce, certifiée ISO 22000:2018 à Tori-Bossito).',
            'Ouverture de places de stage dédiées aux étudiants de Licence et Master de l’École Leader au sein des équipes industrielles du partenaire.',
            'Célébration intergénérationnelle réunissant corps professoral, anciens diplômés et promotions actuelles autour des 25 ans de HECM.',
          ],
          fullText: [
            'Tenue le 28 octobre 2023 et publiée au registre officiel en mai 2024, la 24e édition de la soirée HECM a marqué un jalon symbolique dans le parcours de l’École Leader. Placée sous le signe du jubilé d’argent (1999–2024), cette rencontre annuelle a rassemblé à Cotonou étudiants des différents campus, anciens diplômés, responsables pédagogiques et dirigeants d’entreprises béninoises.',
            'L’édition était placée sous le haut parrainage de M. Christian Mondjenagni, Président-Directeur Général de la société Eau et Technologie Environnement (ETE SA), productrice de l’eau minérale FIFA de Sainte Luce à Tori-Bossito et certifiée selon la norme internationale ISO 22000:2018.',
            'Au-delà des distinctions remises aux promotions et des échanges de réseautage, le parrain a formulé un engagement opérationnel clair : ouvrir régulièrement les portes d’ETE SA aux étudiants de HECM pour leurs stages pratiques de fin de cycle. Ce rapprochement illustre le modèle du Passeport HECM, où chaque diplôme s’appuie sur une immersion directe dans le tissu économique national.',
          ],
        },
        {
          id: 'recrutement-docteurs',
          title: 'Recrutement d’enseignants permanents : deux jeunes docteurs nommés directeurs de site',
          date: 'Mai 2024',
          isoDate: '2024-05-12',
          category: 'Corps professoral',
          location: 'Kandi & Akpakpa',
          readTimeMinutes: 3,
          author: 'Rédaction HECM — École Leader',
          excerpt:
            'Les Drs Clabessi Toussaint (HECM Kandi) et Lokonon Ezéchiel (HECM Akpakpa) ont prêté serment devant le conseil scientifique.',
          imageSrc: '/assets/actualites/recrutement-enseignants-docteurs.jpg',
          altText: 'Investiture officielle de deux directeurs de site permanents en toges vert et blanc HECM',
          imageCaption:
            'Remise des lettres d’accréditation et toges académiques HECM aux deux nouveaux directeurs de site lors de la cérémonie solennelle.',
          sourceLabel: 'hecm-afrique.net · Dépêche n°17',
          pullQuote:
            'L’ancrage de docteurs permanents comme directeurs de site garantit la même exigence pédagogique à Cotonou comme dans le Septentrion.',
          highlights: [
            'Prestation de serment reçue par le Dr Pascal Agbangnan, Maître de Conférences CAMES et vice-président du conseil scientifique.',
            'Nomination du Dr Clabessi Toussaint (sciences de gestion) au poste de directeur de site à HECM Kandi.',
            'Nomination du Dr Lokonon Ezéchiel (économie industrielle) au poste de directeur de site à HECM Akpakpa.',
          ],
          fullText: [
            'Afin de consolider l’encadrement scientifique de ses filières de Licence et spécialités de Master sur l’ensemble du territoire national (avec un programme continu de recrutement doctoral engagé depuis 2017), HECM — École Leader a procédé à l’intégration officielle de deux enseignants-chercheurs permanents titulaires du doctorat.',
            'La cérémonie de prestation de serment s’est déroulée devant le conseil scientifique de l’établissement, présidé pour l’occasion par le Dr Pascal Agbangnan, Maître de Conférences CAMES et vice-président du conseil scientifique de HECM.',
            'À l’issue de cette investiture en toges académiques vert et blanc, le Dr Clabessi Toussaint (spécialiste en sciences de gestion) a pris fonction comme directeur de site du campus de HECM Kandi, tandis que le Dr Lokonon Ezéchiel (docteur en économie industrielle) assure désormais la direction du site de HECM Akpakpa. Cette double nomination renforce le suivi des mémoires professionnels et la qualité des enseignements au plus près des étudiants du Sud comme du Nord du Bénin.',
          ],
        },
        {
          id: 'mobilisation-2m',
          title: 'Les étudiants mobilisent 2 047 500 F CFA pour le Fonds Zéro Palu',
          date: 'Mai 2024',
          isoDate: '2024-05-08',
          category: 'Engagement',
          location: '10 campus · Bénin',
          readTimeMinutes: 3,
          author: 'Rédaction HECM — École Leader',
          excerpt:
            'En lien avec Speak Up Africa et le PNLP, les promotions de l’École Leader ont réuni 2 047 500 F CFA contre le paludisme.',
          imageSrc: '/assets/actualites/mobilisation-etudiants-hecm.jpg',
          altText: 'Présentation à la presse de l’initiative solidaire menée avec HECM — École Leader',
          imageCaption:
            'Point de presse consacré à la remise de la contribution de 2 047 500 F CFA collectée par les étudiants de HECM au profit du Fonds Zéro Palu.',
          sourceLabel: 'hecm-afrique.net · Dépêche n°18',
          pullQuote:
            'Former des cadres compétents signifie aussi éveiller des citoyens capables de fédérer leurs campus autour d’une cause de santé publique.',
          highlights: [
            'Collecte totale vérifiée de 2 047 500 F CFA réunie par les promotions de HECM à travers les campus.',
            'Partenariat conduit avec l’organisation Speak Up Africa et le Programme National de Lutte contre le Paludisme (PNLP).',
            'Intervention officielle portée au nom des étudiants par Halil Bakary lors de la conférence de présentation.',
          ],
          fullText: [
            'La vie universitaire à HECM s’exprime également par l’action citoyenne et solidaire. Au terme d’une mobilisation collective organisée à l’échelle de l’établissement, les étudiantes et étudiants de l’École Leader ont réuni la somme de 2 047 500 F CFA en faveur du Fonds Zéro Palu.',
            'Menée en collaboration avec Speak Up Africa et le Programme National de Lutte contre le Paludisme (PNLP), cette campagne a associé sensibilisation sur les campus et levée de fonds participative, démontrant la capacité d’organisation des bureaux d’étudiants et des responsables de promotion.',
            'Représentant ses camarades lors de l’allocution devant la presse et les partenaires institutionnels, Halil Bakary a rappelé l’attachement des promotions à une formation qui unit maîtrise professionnelle en entreprise et responsabilité sociale durable au Bénin.',
          ],
        },
        {
          id: 'partenariat-shandong-cohorte',
          title: 'Mobilité 1‑2‑1 Chine : départ officiel de la première cohorte vers l’Université Polytechnique de Shandong',
          date: 'Août 2026',
          isoDate: '2026-08-28',
          category: 'International',
          location: 'Jéricho, Cotonou · Shandong, Chine',
          readTimeMinutes: 4,
          author: 'Service Mobilité & Rédaction HECM',
          excerpt:
            'Six étudiants béninois préparés à HECM ont rejoint l’Université Polytechnique de Shandong pour deux ans de spécialisation en robotique et informatique.',
          imageSrc: '/assets/passeport/etape-03-mobilite.jpg',
          altText: 'Cohorte de six étudiants béninois de HECM en partance pour l’Université Polytechnique de Shandong en Chine',
          imageCaption:
            'Les six étudiants de la première cohorte du dispositif 1‑2‑1 lors de la cérémonie de départ organisée au siège de HECM Jéricho à Cotonou.',
          sourceLabel: 'Registre Mobilité HECM · Août 2026',
          pullQuote:
            'Une année de fondamentaux et de langues à Cotonou, deux années d’ingénierie appliquée en Chine et une double perspective professionnelle.',
          highlights: [
            'Six étudiants pionniers sélectionnés après leur première année validée sur les campus HECM au Bénin.',
            'Formation intensive en langue chinoise (mandarin), anglais technique et bases scientifiques avant l’embarquement.',
            'Spécialisation de deux ans en robotique et systèmes informatiques à l’Université Polytechnique de Shandong avant le retour pour l’obtention du diplôme.',
          ],
          fullText: [
            'Fin août 2026, le campus siège de HECM Jéricho à Cotonou a accueilli la cérémonie officielle de départ de la toute première cohorte béninoise inscrite au programme international 1‑2‑1 conclu entre HECM — École Leader et l’Université Polytechnique de Shandong (Chine).',
            'Ce dispositif inédit repose sur une progression en trois temps : une première année accomplie au Bénin pour acquérir les bases académiques ainsi que l’apprentissage du mandarin et de l’anglais ; deux années d’immersion et de spécialisation technologique en Chine dans les domaines de la robotique et de l’informatique ; puis la finalisation et l’obtention conjointe du diplôme.',
            'Entourés des responsables académiques et de leurs familles, les six étudiants de cette promotion inaugurale incarnent concrètement la troisième étape du Passeport HECM : permettre à un bachelier béninois d’amorcer son parcours à proximité de chez lui avant de s’ouvrir aux standards technologiques internationaux.',
          ],
        },
        {
          id: 'laboratoire-lacqe',
          title: 'Inauguration du laboratoire LACQE : un pôle d’analyses des eaux au cœur des filières scientifiques',
          date: 'Déc. 2025',
          isoDate: '2025-12-10',
          category: 'Campus',
          location: 'Cotonou, Bénin',
          readTimeMinutes: 3,
          author: 'Rédaction HECM — École Leader',
          excerpt:
            'HECM renforce ses travaux pratiques scientifiques et agroalimentaires avec l’ouverture du Laboratoire d’Analyses et de Contrôle Qualité des Eaux (LACQE).',
          imageSrc: '/assets/actualites/laboratoire-lacqe.jpg',
          altText: 'Inauguration du laboratoire d’analyses des eaux LACQE par le promoteur Dr Bonaventure Aké Natondé et les étudiants HECM',
          imageCaption:
            'Coupure officielle du ruban inaugural du laboratoire LACQE à Atrokpocodji le 5 décembre 2025.',
          sourceLabel: 'Chaîne officielle HECM · Décembre 2025',
          pullQuote:
            'Mettre la pratique de laboratoire au niveau des exigences de l’industrie agroalimentaire et du contrôle sanitaire au Bénin.',
          highlights: [
            'Équipement dédié aux protocoles physico-chimiques et microbiologiques d’analyse des eaux.',
            'Appui direct aux filières Licence Contrôle Qualité et Génie Agroalimentaire (CQGA) et Analyses Biomédicales (AB).',
            'Ouverture vers des prestations techniques et des études de cas réelles menées avec les partenaires économiques.',
          ],
          fullText: [
            'Réputée depuis 1999 pour ses cursus en gestion, commerce et informatique, l’École Leader confirme le développement de ses filières scientifiques et techniques avec l’inauguration du laboratoire d’analyses des eaux LACQE en décembre 2025.',
            'Conçu pour rapprocher l’enseignement supérieur des réalités industrielles et sanitaires, cet espace technique offre aux étudiantes et étudiants en Contrôle Qualité et Génie Agroalimentaire (CQGA) ainsi qu’en Analyses Biomédicales (AB) des protocoles de mesure conformes aux normes du secteur.',
            'Au-delà des séances de travaux pratiques inscrites au programme de Licence, le laboratoire vient nourrir les projets appliqués de fin de cycle et consolider l’employabilité immédiate des diplômés auprès des laboratoires et industries béninoises.',
          ],
        },
        {
          id: 'soiree-excellence-26eme-2025',
          title: '26e édition de la Soirée de l’Excellence et rentrée des Licences sur les 10 campus',
          date: 'Oct. 2025',
          isoDate: '2025-10-18',
          category: 'Vie étudiante',
          location: '10 campus · Bénin',
          readTimeMinutes: 3,
          author: 'Rédaction HECM — École Leader',
          excerpt:
            'De Jéricho à Kandi, les nouveaux bacheliers ont pris place en uniforme pour la rentrée universitaire dans le sillage de la 26e Soirée de l’Excellence.',
          imageSrc: '/assets/passeport/etape-01-licence.jpg',
          altText: 'Étudiants en uniforme officiel HECM sur le campus lors de la rentrée académique',
          imageCaption:
            'Les promotions de Licence en chemise blanche et cravate rayée HECM réunies lors des temps forts de la rentrée universitaire.',
          sourceLabel: 'Vie académique HECM · Octobre 2025',
          pullQuote:
            'Accueillir chaque promotion avec le même repère de discipline, de proximité territoriale et de fierté collective.',
          highlights: [
            'Célébration des majors de promotion et des partenaires lors de la 26e édition de la Soirée de l’Excellence.',
            'Accueil coordonné des nouveaux étudiants de Licence 1 sur les 10 campus officiels (Sud, Centre et Nord Bénin).',
            'Accès simultané au présentiel (cours du jour et du soir), au centre de test ICDL et à la plateforme hecm-elearning.net.',
          ],
          fullText: [
            'Chaque rentrée à HECM — École Leader s’articule autour de deux moments fondateurs : la reconnaissance des meilleurs parcours académiques lors de la Soirée de l’Excellence, dont la 26e édition s’est tenue en octobre 2025, et l’accueil des nouvelles promotions de Licence sur les dix campus du pays.',
            'De Cotonou (Jéricho et Akpakpa) à Abomey-Calavi, Porto-Novo, Bohicon, Azovè (Aplahoué), Parakou, Natitingou et Kandi, les journées d’intégration et le port de l’uniforme officiel créent dès les premières semaines une cohésion immédiatement perceptible jusque sur les réseaux sociaux étudiants.',
            'Pour accompagner la diversité des profils — bacheliers en formation initiale ou professionnels en reprise d’études — les inscriptions restent ouvertes en cours du jour, du soir et à distance via le portail officiel et la plateforme hecm-elearning.net.',
          ],
        },
        {
          id: 'inauguration-campus-azove',
          title: 'Inauguration du 10e campus HECM à Azovè (Aplahoué) au service du Couffo et du Mono',
          date: 'Sept. 2024',
          isoDate: '2024-09-30',
          category: 'Campus',
          location: 'Azovè · Aplahoué (Couffo)',
          readTimeMinutes: 3,
          author: 'Rédaction HECM — École Leader',
          excerpt:
            'Inauguré le 30 septembre 2024 à Houètognonhoué (Azovè), le dixième campus de l’École Leader rapproche les formations LMD des étudiants du Couffo et du Mono.',
          imageSrc: '/assets/campus/aplahoue.jpg',
          altText: 'Bâtiment moderne à trois niveaux du campus HECM d’Azovè dans la commune d’Aplahoué (Couffo)',
          imageCaption:
            'Le campus universitaire HECM d’Azovè (Houètognonhoué, commune d’Aplahoué), inauguré le 30 septembre 2024 pour les départements du Couffo et du Mono.',
          sourceLabel: 'Le Chasseur Infos · Le Matinal · Sept. 2024',
          pullQuote:
            'Offrir aux jeunes du Couffo et du Mono les mêmes infrastructures académiques et le même encadrement LMD qu’à Cotonou.',
          highlights: [
            'Mise en service officielle le lundi 30 septembre 2024 à Houètognonhoué, dans l’arrondissement d’Azovè (commune d’Aplahoué).',
            'Infrastructure moderne à trois niveaux dotée d’espaces verts, d’un parking et d’un terrain de sport multifonctionnel.',
            'Cérémonie présidée en présence du préfet du Couffo Christophe H. Mégbédji, des responsables académiques fondés autour du Dr Bonaventure Aké Natondé, des parents et des étudiants.',
          ],
          fullText: [
            'Le lundi 30 septembre 2024, en prélude à la rentrée académique 2024–2025, HECM — École Leader a officiellement inauguré son dixième campus universitaire à Houètognonhoué, dans l’arrondissement d’Azovè (commune d’Aplahoué, département du Couffo).',
            'Conçu sous l’impulsion du fondateur Dr Bonaventure Aké Natondé, ce nouveau pôle universitaire rassemble un bâtiment moderne à trois niveaux érigé sur un vaste domaine comprenant des espaces verts, une aire de stationnement et un terrain de sport multifonctionnel.',
            'Ouverte en présence des autorités politico-administratives — dont le préfet du département du Couffo, Christophe H. Mégbédji — ainsi que des équipes pédagogiques et des familles, cette implantation répond à une attente forte de proximité pour les bacheliers et professionnels des départements du Couffo et du Mono.',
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
            { label: 'Licence (25 filières)', href: '/formations?cycle=Licence+%28BAC%2B3%29' },
            { label: 'Master (15 spécialités)', href: '/formations?cycle=Master+%28BAC%2B5%29' },
            { label: 'Toutes les formations', href: '/formations' },
            {
              label: 'Plateforme e-learning',
              href: 'https://www.hecm-elearning.net',
              external: true,
            },
          ],
        },
        {
          id: 'admissions',
          title: 'Admissions',
          links: [
            { label: 'Étapes & calendrier', href: '/admissions' },
            {
              label: 'Portail officiel d’inscription',
              href: 'https://hecm.inscription.africawebstudent.net/',
              external: true,
            },
            { label: 'Pré-inscription rapide', href: '#admissions', action: 'enrol' },
          ],
        },
        {
          id: 'ecole',
          title: 'École',
          links: [
            { label: 'Histoire & fondateur', href: '#histoire' },
            { label: 'Passeport HECM', href: '#passeport' },
            { label: 'Les 10 campus', href: '#campus' },
            { label: 'Actualités', href: '#actualites' },
            {
              label: 'Chaîne YouTube officielle',
              href: 'https://www.youtube.com/@hecmofficiel5368',
              external: true,
            },
          ],
        },
        {
          id: 'contact',
          title: 'Contact',
          links: [
            { label: '+229 01 21 32 48 89', href: 'tel:+2290121324889' },
            { label: '+229 01 95 42 41 71', href: 'tel:+2290195424171' },
            { label: 'contact@hecm-afrique.net', href: 'mailto:contact@hecm-afrique.net' },
            {
              label: 'hecm-afrique.net',
              href: 'https://www.hecm-afrique.net',
              external: true,
            },
          ],
        },
      ],
      legalLinks: [
        { id: 'privacy', label: 'Politique de confidentialité' },
        { id: 'legal', label: 'Mentions légales' },
      ],
      copyright: '© 1999–2026 HECM — École Leader. Tous droits réservés.',
      authorNote:
        'Note d’auteur — Ce site n’est pas le site officiel de HECM et n’aspire nullement à le devenir. Je m’appelle Horacio CHINKOUN, étudiant en SSI1 à Atrokpocodji, et ce projet est tout simplement la concrétisation d’un vieux caprice.',
    },
    modals: {
      close: 'Fermer',
      enrolTitle: 'Pré-inscription en ligne',
      enrolSubtitle:
        'Déposez votre demande de pré-inscription pour recevoir la liste des pièces justificatives et confirmer votre campus.',
      adviserTitle: 'Parler à un conseiller',
      adviserSubtitle:
        'Posez votre question sur nos 25 Licences, 15 spécialités de Master, le calendrier 2026–2027 ou les droits d’inscription (dès 35 000 F CFA). Ou appelez le +229 01 95 42 41 71.',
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
        'Éditeur : HECM — École Leader (Haute École de Commerce et de Management), fondée en 1999 par Aké Natondé. Membre de la Chambre de Commerce et d’Industrie du Bénin (CCIB) et centre de test accrédité ICDL.',
        'Siège social : Vons ORCA Deco Jéricho, 01 BP 3842 Cotonou, République du Bénin. Téléphones : +229 01 95 42 41 71 / +229 01 21 32 48 89 · E-mail : ecoleleader@yahoo.fr / contact@hecm-afrique.net · Site officiel : hecm-afrique.net.',
      ],
      youtubeNotice:
        'Lecteur youtube-nocookie.com prêt : dès que l’identifiant officiel de la vidéo YouTube ou TikTok du campus est renseigné par l’administration, le flux vidéo se charge ici uniquement après ce clic.',
      openChannelLabel: 'Fermer l’aperçu vidéo',
      programmeModalOutcomes: 'Débouchés & atouts',
      programmeModalModules: 'Filières & points clés du parcours',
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
        { value: '10', label: 'official campuses in Benin' },
        { value: '25 / 15', label: 'Bachelor’s (BAC+3) & Master’s (BAC+5) tracks' },
      ],
      graphicAlt:
        'HECM — École Leader institutional composition on Night Green with Passport rosette motif.',
    },
    passport: {
      kicker: 'HECM Passport',
      title: 'A pathway, not just a degree.',
      intro:
        'Every step of your journey is documented across our campuses, through to your first role.',
      steps: [
        {
          index: '01',
          badge: 'Step 01 · Benin',
          title: 'Bachelor’s.',
          description: 'A career-focused programme, close to home.',
          stampTop: 'VALIDATED · STEP 01',
          stampWord: 'BACHELOR',
          scrollTarget: 0.32,
          imageSrc: '/assets/passeport/etape-01-licence.jpg',
          altText: 'HECM students in official uniform on campus in Benin',
          photoCaption: 'Undergraduate cohort across HECM campuses in Benin.',
          proofHighlight: '25 Bachelor’s tracks · ICDL test centre · 10 campuses',
        },
        {
          index: '02',
          badge: 'Step 02 · Network',
          title: 'Internship or work-study.',
          description: 'Companies and partners, from the first cycle.',
          stampTop: 'VALIDATED · STEP 02',
          stampWord: 'INTERNSHIP',
          scrollTarget: 0.5,
          imageSrc: '/assets/passeport/etape-02-pratique.jpg',
          altText: 'Trainees collaborating over a laptop during a mentored company session',
          photoCaption: 'Supervised practical projects with corporate partners.',
          proofHighlight: 'Company internships · CCIB member · Applied projects',
        },
        {
          index: '03',
          badge: 'Step 03 · International',
          title: 'Master’s or mobility.',
          description: 'Continue your studies, here or abroad.',
          stampTop: 'VALIDATED · STEP 03',
          stampWord: 'MASTER’S',
          scrollTarget: 0.68,
          imageSrc: '/assets/passeport/etape-03-mobilite.jpg',
          altText: 'Cohort of six HECM students departing for Shandong Polytechnic University in China',
          photoCaption: 'HECM — Shandong Polytechnic University 1‑2‑1 mobility cohort (2026).',
          proofHighlight: '15 Master’s tracks · 1‑2‑1 China mobility · E‑learning',
        },
        {
          index: '04',
          badge: 'Step 04 · Career',
          title: 'First job.',
          description: 'Placement, the alumni network and what comes next.',
          stampTop: 'VALIDATED · STEP 04',
          stampWord: 'CAREER',
          scrollTarget: 0.86,
          imageSrc: '/assets/passeport/etape-04-carriere.jpg',
          altText: 'Corporate executive reviewing documents at a modern office desk',
          photoCaption: 'Graduate placement and École Leader alumni network support.',
          proofHighlight: '50,000+ alumni · PhD supervision · Since 1999',
        },
      ],
      primaryCta: 'Enrol now',
      secondaryCta: 'Explore programmes',
      progressLabel: 'Selected step',
      notebookHeader: 'VERIFIED PATHWAY',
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
      portalLabel: 'Official enrolment portal',
      portalUrl: 'https://hecm.inscription.africawebstudent.net/',
      elearningLabel: 'E-learning platform',
      elearningUrl: 'https://www.hecm-elearning.net',
      contactPhone: '+229 01 95 42 41 71 / +229 01 21 32 48 89',
      contactPhoneHref: 'tel:+2290195424171',
      contactEmail: 'contact@hecm-afrique.net',
      primaryCta: 'Enrol online',
      secondaryCta: 'Speak to an adviser',
    },
    campus: {
      kicker: 'Campuses',
      title: 'Close to you, across Benin.',
      adminNote:
        'All 10 campuses and direct lines come from the official 2026–2027 HECM headquarters brochure (Vons ORCA Deco Jéricho, 01 BP 3842 Cotonou), including Azovè (Couffo) and Calavi.',
      mapAriaLabel: 'Geographic map of Benin showing the 10 official HECM campuses',
      registerHeading: 'Official Benin campus register',
      items: CAMPUSES_BENIN,
    },
    voices: {
      kicker: 'School voices',
      title: 'See the school come alive.',
      privacyNote:
        'Privacy-first playback: video players load only when you click “Play”.',
      playLabel: 'Play',
      closePlayerLabel: 'Close player',
      reelsTitle: 'Short vertical clips · TikTok & campus energy',
      tiktokBannerTitle: 'HECM on TikTok',
      tiktokBannerNote:
        'Integration days, uniform spirit and campus life shared weekly across TikTok.',
      tiktokLinks: [
        { label: '#hecm', href: 'https://www.tiktok.com/tag/hecm' },
        { label: '#ecoleleader', href: 'https://www.tiktok.com/tag/ecoleleader' },
        { label: '@hecmofficiel', href: 'https://www.tiktok.com/@hecmofficiel' },
        {
          label: 'Explore on TikTok',
          href: 'https://www.tiktok.com/search?q=HECM%20Ecole%20Leader%20Benin',
        },
      ],
      reels: [
        {
          id: 'reel-uniforme',
          title: 'HECM Uniform Pride',
          campus: 'Student life · Campus',
          tag: 'Campus vibe',
          posterSrc: '/assets/voix/tiktok-uniforme.jpg',
          youtubeId: 'ST62m92uJaw',
          altText: 'Students in HECM white shirts and striped ties cheering together',
        },
        {
          id: 'reel-abomey-bohicon',
          title: 'Integration Day — Abomey & Bohicon',
          campus: 'Bohicon · 2025 Edition',
          tag: 'Integration',
          posterSrc: '/assets/voix/tiktok-integration-abomey.jpg',
          youtubeId: 'j-O8Sbi96fQ',
          altText: 'Festive student spirit during HECM Integration Day in Abomey and Bohicon',
        },
        {
          id: 'reel-parakou',
          title: 'Integration Day — HECM Parakou',
          campus: 'Parakou · 2026 Edition',
          tag: 'North Campus',
          posterSrc: '/assets/voix/tiktok-integration-parakou.jpg',
          youtubeId: 'Hg1sVC2f3L8',
          altText: 'Highlights from HECM Parakou 2026 Integration Day',
        },
        {
          id: 'reel-rentree-l1',
          title: 'First-Year Intake',
          campus: '10 campuses · 2025–2026',
          tag: 'Intake',
          posterSrc: '/assets/voix/tiktok-rentree-l1.jpg',
          youtubeId: 'BxugsxKbQWI',
          altText: 'First-year Bachelor students gathered in the HECM campus courtyard',
        },
      ],
      reportsTitle: 'Campus reports & milestones',
      channelLabel: 'Official YouTube channel (@hecmofficiel5368)',
      channelUrl: 'https://www.youtube.com/@hecmofficiel5368',
      items: [
        {
          id: 'partenariat-shandong',
          title: 'HECM — Shandong Polytechnic University Partnership',
          subtitle: 'Overview of the 1-2-1 mobility track to China.',
          duration: 'Mobility',
          date: 'Sept. 2026',
          youtubeId: 'EB2Yi1I3cY4',
          altText: 'Video preview: HECM — Shandong Polytechnic University',
        },
        {
          id: 'laboratoire-lacqe',
          title: 'LACQE Laboratory Inauguration',
          subtitle: 'Launch of the water analysis laboratory for science tracks.',
          duration: 'Campus',
          date: 'Dec. 2025',
          youtubeId: 'NHW1vj9w79A',
          altText: 'Video preview: LACQE laboratory inauguration at HECM',
        },
        {
          id: 'soiree-excellence-26',
          title: 'Evening of Excellence — 26th Edition',
          subtitle: 'Celebrating top graduates, partners and the HECM community.',
          duration: 'Gala',
          date: 'Oct. 2025',
          youtubeId: 'qYo2CTRsoZA',
          altText: 'Video preview: HECM 26th Evening of Excellence',
        },
        {
          id: 'journee-integration',
          title: 'Integration Day — 19th Edition',
          subtitle: 'Welcoming incoming students, academic orientation and campus associations.',
          duration: 'Student life',
          youtubeId: 'exncmWZexro',
          altText: 'Video preview: HECM — 19th Integration Day',
        },
        {
          id: 'soiree-excellence',
          title: 'Evening of Excellence — 19th Edition',
          subtitle: 'Honouring top graduating cohorts and connecting them with the alumni network.',
          duration: 'Archive',
          youtubeId: 'jnQbhPRzCjg',
          altText: 'Video preview: HECM — 19th Evening of Excellence',
        },
        {
          id: 'campus-porto-novo',
          title: 'Porto-Novo Campus',
          subtitle: 'Inside the academic facilities of École Leader in Porto-Novo.',
          duration: 'Tour',
          youtubeId: 'xKM3KOu0iAw',
          altText: 'Video preview: HECM Porto-Novo Campus',
        },
      ],
    },
    news: {
      kicker: 'News',
      title: 'What’s happening at HECM.',
      readLabel: 'Read article',
      allNewsLabel: 'All news',
      archiveNote:
        'Institutional dispatches archived from hecm-afrique.net across all 10 Benin campuses.',
      journalTitle: 'The HECM Journal',
      journalSubtitle:
        'Campus dispatches, student life, faculty appointments and international mobility across our 10 campuses.',
      backToHomeLabel: 'Home',
      backToJournalLabel: 'All news',
      shareLabel: 'Copy article link',
      copiedLabel: 'Link copied to clipboard',
      keyTakeawaysTitle: 'Key takeaways',
      relatedTitle: 'More from the journal',
      notFoundTitle: 'Dispatch not found',
      notFoundBody:
        'The requested article could not be found. Browse all HECM dispatches in the newsroom archive.',
      emptyFilterBody: 'No dispatches published in this category yet.',
      resetFilterLabel: 'View all dispatches',
      articles: [
        {
          id: 'soiree-hecm-24',
          isLead: true,
          title: '24th edition of the HECM Gala Evening',
          date: 'May 2024',
          isoDate: '2024-05-15',
          category: 'Student life',
          location: 'Cotonou, Benin',
          readTimeMinutes: 3,
          author: 'HECM Editorial Desk',
          excerpt:
            'Students, alumni and corporate partners gathered to celebrate the 24th annual HECM evening.',
          imageSrc: '/assets/actualites/24eme-edition-soiree-hecm.jpg',
          altText: 'HECM 1999-2024 silver jubilee and 24th edition Gala Evening celebration',
          imageCaption: 'Silver jubilee 1999–2024 and 24th HECM Gala celebration in Cotonou.',
          sourceLabel: 'hecm-afrique.net',
          highlights: [
            'Sponsored by Christian Mondjenagni (CEO of ETE SA — FIFA Sainte Luce mineral water).',
            'Internship commitments opened for HECM Bachelor’s and Master’s students.',
          ],
          fullText: [
            'The 24th edition of the HECM Evening brought together current cohorts, faculty and business leaders from Benin to celebrate academic achievement and community life.',
            'Each year, the event highlights student-led initiatives and strengthens ties between campuses and alumni.',
          ],
        },
        {
          id: 'recrutement-docteurs',
          title: 'Permanent faculty recruitment: two young PhD holders join HECM',
          date: 'May 2024',
          isoDate: '2024-05-12',
          category: 'Faculty',
          location: 'Kandi & Akpakpa',
          readTimeMinutes: 3,
          author: 'HECM Editorial Desk',
          excerpt:
            'The institution strengthens academic supervision with two newly appointed permanent PhD lecturers.',
          imageSrc: '/assets/actualites/recrutement-enseignants-docteurs.jpg',
          altText: 'Official presentation to the two permanent PhD faculty members at HECM',
          imageCaption: 'Academic regalia presentation to the two newly appointed campus site directors.',
          sourceLabel: 'hecm-afrique.net',
          highlights: [
            'Swearing-in ceremony chaired by Dr Pascal Agbangnan (CAMES Associate Professor).',
            'New Site Directors appointed in Kandi and Akpakpa.',
          ],
          fullText: [
            'As part of its commitment to academic rigour, HECM has welcomed two permanent PhD-holding lecturers across its Bachelor’s and Master’s programmes.',
            'Their appointment reinforces applied research supervision and final-year thesis mentoring.',
          ],
        },
        {
          id: 'mobilisation-2m',
          title: 'École Leader students raise over 2 million CFA francs',
          date: 'May 2024',
          isoDate: '2024-05-08',
          category: 'Community',
          location: '10 campuses · Benin',
          readTimeMinutes: 3,
          author: 'HECM Editorial Desk',
          excerpt:
            'A student-led solidarity drive at HECM raised more than 2 million CFA francs.',
          imageSrc: '/assets/actualites/mobilisation-etudiants-hecm.jpg',
          altText: 'Press briefing on the solidarity initiative led with HECM — École Leader',
          imageCaption: 'Press briefing presenting the 2,047,500 CFA franc Zero Malaria contribution.',
          sourceLabel: 'hecm-afrique.net',
          highlights: [
            '2,047,500 CFA francs raised collectively across HECM campuses.',
            'Delivered in partnership with Speak Up Africa and the PNLP.',
          ],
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
      authorNote:
        'Author’s note — This site is not the official HECM website and does not aspire to become it. I am Horacio CHINKOUN, an SSI1 student at the Atrokpocodji campus, and this project is simply the realization of a long-standing personal whim.',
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
