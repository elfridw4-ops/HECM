import type { FormationTrack } from './formationsCatalog';
import { getTrackPaymentScheduleText } from './tuitionSchedule';

export interface VerifiedSemesterYear {
  yearLabel: string;
  semestersLabel: string;
  summary: string;
}

export interface VerifiedSemesterOrganization {
  headline: string;
  summary: string;
  creditSummary: string;
  years: VerifiedSemesterYear[];
}

export interface VerifiedTrackEnrichment {
  paymentSchedule: string;
  studentPortalNote: string;
  stageSummary: string;
  defenseSummary: string;
  nextTrackSlugs: string[];
  bridgesNote: string;
  semesterOrganization: VerifiedSemesterOrganization;
}

const VERIFIED_LICENCE_STAGE =
  'Stage pratique obligatoire en fin de cycle au sein d’entreprises, cabinets ou institutions partenaires (réseau CCIB), encadré par un maître de stage et un enseignant référent.';

const VERIFIED_LICENCE_DEFENSE =
  'Rédaction d’un rapport de stage ou mémoire professionnel de fin d’études, puis soutenance devant un jury académique après validation pédagogique et régularisation des frais en scolarité.';

const VERIFIED_MASTER_STAGE =
  'Immersion professionnelle, mission appliquée en entreprise ou terrain d’enquête encadré tout au long du second cycle.';

const VERIFIED_MASTER_DEFENSE =
  'Élaboration d’un mémoire de spécialité sous la direction d’un docteur permanent ou praticien habilité, suivie d’une soutenance publique devant jury et du contrôle des acquis.';

const VERIFIED_PORTAL_NOTE =
  'Suivi des notes semestrielles, quittances et 3 tranches sur AfricaWebStudent et GestStudent (hecm.inscription.africawebstudent.net) ; certification bureautique ICDL accessible sur site.';

const VERIFIED_LICENCE_SEMESTERS: VerifiedSemesterOrganization = {
  headline: '2 semestres fixes par année universitaire (L1 à L3)',
  summary:
    'Chaque année de Licence comprend deux semestres structurés autour d’un nombre fixe d’Unités d’Enseignement (UE) et de matières (éléments constitutifs). La répartition précise est communiquée par la scolarité et suivie sur GestStudent.',
  creditSummary: '30 crédits LMD / semestre · 180 crédits au total',
  years: [
    {
      yearLabel: 'Licence 1 (L1)',
      semestersLabel: 'Semestre 1 & Semestre 2',
      summary:
        'Acquisition des fondamentaux et de la méthodologie sur deux semestres à programme fixe d’UE et de matières.',
    },
    {
      yearLabel: 'Licence 2 (L2)',
      semestersLabel: 'Semestre 3 & Semestre 4',
      summary:
        'Approfondissement disciplinaire et mise en pratique des outils métier sur deux semestres consécutifs.',
    },
    {
      yearLabel: 'Licence 3 (L3)',
      semestersLabel: 'Semestre 5 & Semestre 6',
      summary:
        'Spécialisation professionnelle, stage pratique obligatoire en entreprise et soutenance de fin de cycle.',
    },
  ],
};

const VERIFIED_MASTER_SEMESTERS: VerifiedSemesterOrganization = {
  headline: '2 semestres fixes par année universitaire (M1 & M2)',
  summary:
    'Selon le même cadrage LMD, chaque année de Master se découpe en deux semestres dotés d’un programme fixe d’Unités d’Enseignement (UE) et de matières de spécialité, avec suivi semestriel sur GestStudent.',
  creditSummary: '30 crédits LMD / semestre · 120 crédits sur le cycle',
  years: [
    {
      yearLabel: 'Master 1 (M1)',
      semestersLabel: 'Semestre 1 & Semestre 2',
      summary:
        'Maîtrise managériale ou technologique avancée et séminaires d’analyse répartis sur deux semestres fixes.',
    },
    {
      yearLabel: 'Master 2 (M2)',
      semestersLabel: 'Semestre 3 & Semestre 4',
      summary:
        'Séminaires d’expertise en S3, puis mission en organisation, rédaction et soutenance publique du mémoire en S4.',
    },
  ],
};

const VERIFIED_SHANDONG_SEMESTERS: VerifiedSemesterOrganization = {
  headline: '1 an à Cotonou (2 semestres) + 2 ans en Chine',
  summary:
    'La première année préparatoire à Cotonou suit un découpage en deux semestres fixes (sciences, informatique, anglais et mandarin intensifs) avant les deux années d’immersion à l’Université Polytechnique de Shandong.',
  creditSummary: 'Parcours international 1‑2‑1 · Cotonou & Shandong',
  years: [
    {
      yearLabel: 'Année 1 · Cotonou',
      semestersLabel: 'Semestre 1 & Semestre 2',
      summary:
        'Socle scientifique, algorithmique et préparation linguistique en anglais et chinois sur deux semestres.',
    },
    {
      yearLabel: 'Années 2 & 3 · Chine',
      semestersLabel: 'Calendrier Shandong',
      summary:
        'Spécialisation en robotique et systèmes informatiques selon le rythme semestriel de l’université partenaire.',
    },
  ],
};

const VERIFIED_ELEARNING_SEMESTERS: VerifiedSemesterOrganization = {
  headline: '2 semestres fixes par année (Licence & Master FOAD)',
  summary:
    'Les formations ouvertes et à distance sur hecm-elearning.net appliquent exactement la même architecture LMD à deux semestres par an et un nombre fixe d’UE et de matières par semestre qu’en présentiel.',
  creditSummary: '30 crédits LMD / semestre (S1–S6 Licence · S1–S4 Master)',
  years: [
    {
      yearLabel: 'Licence FOAD (L1 à L3)',
      semestersLabel: '2 semestres / an · S1 à S6',
      summary:
        'Même programme fixe d’UE et de matières par semestre qu’en cours du jour ou du soir.',
    },
    {
      yearLabel: 'Master FOAD (M1 & M2)',
      semestersLabel: '2 semestres / an · S1 à S4',
      summary:
        'Parcours semestriels encadrés à distance jusqu’au mémoire et à la soutenance devant jury.',
    },
  ],
};

const TRACK_BRIDGE_DETAILS: Record<
  string,
  Pick<
    VerifiedTrackEnrichment,
    'nextTrackSlugs' | 'bridgesNote'
  > &
    Partial<
      Pick<
        VerifiedTrackEnrichment,
        | 'paymentSchedule'
        | 'studentPortalNote'
        | 'stageSummary'
        | 'defenseSummary'
        | 'semesterOrganization'
      >
    >
> = {
  'licence-fca': {
    nextTrackSlugs: ['master-audit-controle-gestion', 'master-fiscalite'],
    bridgesNote:
      'Poursuite directe vers les Masters Audit et Contrôle de Gestion ou Fiscalité à HECM ; compétences tableur et gestion adossées au centre de test ICDL.',
  },
  'licence-bfa': {
    nextTrackSlugs: ['master-banque-assurance', 'master-audit-controle-gestion'],
    bridgesNote:
      'Accès privilégié au Master Banque et Assurance ou au Master Audit et Contrôle de Gestion après validation du BAC+3.',
  },
  'licence-mcc': {
    nextTrackSlugs: ['master-marketing-publicite', 'master-management-projets'],
    bridgesNote:
      'Continuité naturelle vers le Master Marketing Stratégique et Publicité ou le Master Management des Projets.',
  },
  'licence-grh': {
    nextTrackSlugs: ['master-grh', 'master-management-projets'],
    bridgesNote:
      'Poursuite directe en Master Administration et Gestion des Ressources Humaines ou en Management des Projets à HECM.',
  },
  'licence-tl': {
    nextTrackSlugs: ['master-transport-logistique', 'master-management-projets'],
    bridgesNote:
      'Poursuite directe vers le Master Transport et Logistique ou le Master Management des Projets, en lien avec les opérateurs portuaires et membres de la CCIB.',
  },
  'licence-egp': {
    nextTrackSlugs: ['master-management-projets', 'master-marketing-publicite'],
    bridgesNote:
      'Poursuite vers le Master Management des Projets pour diriger des programmes ou structurer des PME.',
  },
  'licence-th': {
    nextTrackSlugs: ['master-tourisme', 'master-marketing-publicite'],
    bridgesNote:
      'Continuité directe vers le Master Tourisme ou le Master Marketing Stratégique et Publicité à HECM.',
  },
  'licence-jl': {
    nextTrackSlugs: ['master-journalisme', 'master-marketing-publicite'],
    bridgesNote:
      'Poursuite directe vers le Master Journalisme ou le Master Marketing Stratégique et Publicité.',
  },
  'licence-ad': {
    nextTrackSlugs: ['master-grh', 'master-management-projets'],
    bridgesNote:
      'Filière fortement adossée aux certifications numériques du centre ICDL de HECM, avec poursuite possible vers le Master GRH ou Management des Projets.',
  },
  'licence-sjp': {
    nextTrackSlugs: ['master-droit-affaires', 'master-fiscalite'],
    bridgesNote:
      'Poursuite privilégiée vers le Master Droit des Affaires ou le Master Fiscalité à HECM.',
  },
  'licence-se': {
    nextTrackSlugs: ['master-sciences-economiques', 'master-banque-assurance'],
    bridgesNote:
      'Continuité directe vers le Master Sciences Économiques ou le Master Banque et Assurance.',
  },
  'licence-gcl': {
    nextTrackSlugs: ['master-gestion-collectivites-locales', 'master-passation-marches'],
    bridgesNote:
      'Poursuite directe vers le Master Gestion des Collectivités Locales ou le Master Gestion et Passation des Marchés.',
  },
  'licence-gpm': {
    nextTrackSlugs: ['master-passation-marches', 'master-management-projets'],
    bridgesNote:
      'Accès direct au Master Gestion et Passation des Marchés ou au Master Management des Projets.',
  },
  'licence-ri': {
    nextTrackSlugs: ['master-management-projets', 'master-droit-affaires'],
    bridgesNote:
      'Passerelle vers le Master Management des Projets internationaux ou le Master Droit des Affaires.',
  },
  'licence-gi': {
    nextTrackSlugs: ['master-genie-informatique', 'mobilite-shandong-1-2-1'],
    bridgesNote:
      'Passerelle directe vers le Master Génie Informatique ou éligibilité au programme international 1‑2‑1 Chine (robotique et systèmes informatiques à Shandong).',
  },
  'licence-rit': {
    nextTrackSlugs: ['master-genie-informatique', 'mobilite-shandong-1-2-1'],
    bridgesNote:
      'Poursuite vers le Master Génie Informatique ou candidature à la formule de mobilité internationale 1‑2‑1 avec l’Université Polytechnique de Shandong.',
  },
  'licence-ssi': {
    nextTrackSlugs: ['master-genie-informatique', 'mobilite-shandong-1-2-1'],
    bridgesNote:
      'Spécialisation cybersécurité ouvrant vers le Master Génie Informatique ou la mobilité 1‑2‑1 Shandong.',
  },
  'licence-cqga': {
    stageSummary:
      'Travaux pratiques encadrés en laboratoire scientifique (dont le laboratoire d’analyses des eaux LACQE inauguré fin 2025) et stage obligatoire en unité agroalimentaire ou laboratoire de contrôle.',
    nextTrackSlugs: ['master-analyses-biomedicales', 'master-management-projets'],
    bridgesNote:
      'Appui analytique direct du laboratoire LACQE de HECM et poursuite possible vers les Masters Analyses Biomédicales ou Management des Projets.',
  },
  'licence-ab': {
    stageSummary:
      'Travaux pratiques en biologie clinique renforcés par les équipements analytiques de l’école (pôle LACQE) et immersions obligatoires en laboratoire ou structure hospitalière.',
    nextTrackSlugs: ['master-analyses-biomedicales', 'master-management-projets'],
    bridgesNote:
      'Continuité directe vers le Master Analyses Biomédicales (jour & soir) ou le Management de Projets en santé.',
  },
  'licence-genie-civil': {
    nextTrackSlugs: ['master-management-projets', 'master-passation-marches'],
    bridgesNote:
      'Poursuite vers le Master Management des Projets d’infrastructures ou la Passation des Marchés de travaux.',
  },
  'licence-geometre-topographe': {
    nextTrackSlugs: ['master-management-projets', 'master-gestion-collectivites-locales'],
    bridgesNote:
      'Passerelle vers le Master Management des Projets ou Gestion des Collectivités Locales (aménagement foncier).',
  },
  'licence-geer': {
    nextTrackSlugs: ['master-management-projets', 'mobilite-shandong-1-2-1'],
    bridgesNote:
      'Ouverture vers le Master Management des Projets énergétiques ou les coopérations technologiques HECM.',
  },
  'licence-eau-assainissement': {
    stageSummary:
      'Travaux pratiques d’analyse physico-chimique et bactériologique au laboratoire LACQE de HECM et immersion terrain sur ouvrages hydrauliques et WASH.',
    nextTrackSlugs: ['master-management-projets', 'master-gestion-collectivites-locales'],
    bridgesNote:
      'Filière directement reliée au laboratoire LACQE et ouvrant vers la gestion des projets hydrauliques ou services communaux.',
  },
  'licence-hotellerie-restauration': {
    nextTrackSlugs: ['master-tourisme', 'master-marketing-publicite'],
    bridgesNote:
      'Continuité naturelle vers le Master Tourisme ou le Master Marketing Stratégique et Publicité.',
  },
  'licence-froid-climatisation': {
    nextTrackSlugs: ['master-management-projets', 'licence-geer'],
    bridgesNote:
      'Spécialité industrielle technique ouvrant vers le pilotage de projets industriels et énergétiques.',
  },
  'master-audit-controle-gestion': {
    nextTrackSlugs: ['master-fiscalite', 'e-learning-hecm'],
    bridgesNote:
      'Spécialité complémentaire du Master Fiscalité ; également accessible à distance via la plateforme officielle hecm-elearning.net.',
  },
  'master-marketing-publicite': {
    nextTrackSlugs: ['master-management-projets', 'e-learning-hecm'],
    bridgesNote:
      'Complémentarité stratégique avec le Master Management des Projets et accès possible aux ressources numériques sur hecm-elearning.net.',
  },
  'master-management-projets': {
    nextTrackSlugs: ['master-audit-controle-gestion', 'e-learning-hecm'],
    bridgesNote:
      'Synergie fréquente avec le contrôle de gestion (M‑ACG) pour la direction financière de programmes ; suivi possible sur hecm-elearning.net.',
  },
  'master-grh': {
    nextTrackSlugs: ['master-management-projets', 'e-learning-hecm'],
    bridgesNote:
      'Conduite du changement reliée aux projets d’organisation (M‑MP) et modalités compatibles avec l’activité salariée sur hecm-elearning.net.',
  },
  'master-banque-assurance': {
    nextTrackSlugs: ['master-audit-controle-gestion', 'master-fiscalite'],
    bridgesNote:
      'Passerelles d’expertise vers l’audit financier (M‑ACG) et la fiscalité bancaire et assurantielle (M‑FISC).',
  },
  'master-fiscalite': {
    nextTrackSlugs: ['master-audit-controle-gestion', 'e-learning-hecm'],
    bridgesNote:
      'Double compétence prisée en cabinet avec le Master Audit et Contrôle de Gestion ; parcours disponible via hecm-elearning.net.',
  },
  'master-genie-informatique': {
    nextTrackSlugs: ['mobilite-shandong-1-2-1', 'e-learning-hecm'],
    bridgesNote:
      'Pôle technologique relié aux dynamiques d’innovation logicielle et aux partenariats internationaux dont la coopération avec Shandong.',
  },
  'master-tourisme': {
    nextTrackSlugs: ['master-marketing-publicite', 'master-management-projets'],
    bridgesNote:
      'Double compétence prisée avec le Marketing Stratégique et le Management des Projets culturels et hôteliers.',
  },
  'master-droit-affaires': {
    nextTrackSlugs: ['master-fiscalite', 'master-passation-marches'],
    bridgesNote:
      'Synergie directe avec les Masters Fiscalité et Gestion et Passation des Marchés pour le conseil et la direction juridique.',
  },
  'master-sciences-economiques': {
    nextTrackSlugs: ['master-banque-assurance', 'master-management-projets'],
    bridgesNote:
      'Complémentarité analytique avec les Masters Banque et Assurance et Management des Projets.',
  },
  'master-gestion-collectivites-locales': {
    nextTrackSlugs: ['master-passation-marches', 'master-management-projets'],
    bridgesNote:
      'Expertise combinée avec la Passation des Marchés et le Management de projets territoriaux.',
  },
  'master-passation-marches': {
    nextTrackSlugs: ['master-management-projets', 'master-droit-affaires'],
    bridgesNote:
      'Lien fort avec le Management des Projets bailleurs et le Droit des Affaires OHADA.',
  },
  'master-journalisme': {
    nextTrackSlugs: ['master-marketing-publicite', 'e-learning-hecm'],
    bridgesNote:
      'Complémentarité avec le Master Marketing Stratégique et Publicité pour les directions éditoriales et médias.',
  },
  'master-transport-logistique': {
    nextTrackSlugs: ['master-passation-marches', 'master-management-projets'],
    bridgesNote:
      'Ouverture directe sur les directions achats, supply chain portuaire et gestion de projets internationaux.',
  },
  'master-analyses-biomedicales': {
    stageSummary:
      'Séminaires avancés de laboratoire, démarches ISO 15189 et immersions cliniques en cours du jour ou du soir.',
    nextTrackSlugs: ['licence-ab', 'master-management-projets'],
    bridgesNote:
      'Prolongement naturel de la Licence AB avec les équipements du pôle analytique LACQE.',
  },
  'mobilite-shandong-1-2-1': {
    paymentSchedule: getTrackPaymentScheduleText({
      slug: 'mobilite-shandong-1-2-1',
      cycle: 'Mobilité & E-learning',
      category: 'special',
    }),
    studentPortalNote:
      'Dossier suivi conjointement par la direction académique de HECM à Cotonou et le secrétariat international partenaire ; préparation linguistique mandarin et anglais incluse.',
    stageSummary:
      'Première année scientifique et linguistique à Cotonou suivie de deux années immersives en laboratoire d’informatique et robotique à l’Université Polytechnique de Shandong (première cohorte partie fin août 2026).',
    defenseSummary:
      'Validation des projets techniques de spécialisation en Chine en vue de l’obtention du diplôme dans le cadre du partenariat officiel 1‑2‑1.',
    nextTrackSlugs: ['master-genie-informatique', 'licence-gi'],
    bridgesNote:
      'S’inscrit à l’Étape 03 du Passeport HECM et prolonge l’ancrage technologique des filières Génie Informatique et Réseaux.',
    semesterOrganization: VERIFIED_SHANDONG_SEMESTERS,
  },
  'e-learning-hecm': {
    paymentSchedule: getTrackPaymentScheduleText({
      slug: 'e-learning-hecm',
      cycle: 'Mobilité & E-learning',
      category: 'special',
    }),
    studentPortalNote:
      'Cours, devoirs et classes virtuelles sur hecm-elearning.net ; dossiers et résultats synchronisés via AfricaWebStudent / GestStudent avec accès au centre ICDL.',
    stageSummary:
      'Stage pratique ou application professionnelle équivalente au présentiel (compatible avec une activité en poste après validation pédagogique).',
    defenseSummary:
      'Évaluations académiques encadrées et soutenance de fin de cycle Licence ou Master selon les mêmes exigences LMD que sur campus.',
    nextTrackSlugs: ['licence-fca', 'master-audit-controle-gestion'],
    bridgesNote:
      'Permet de suivre à distance la majorité des filières tertiaires de Licence et de Master avec possibilité de rattachement aux campus HECM.',
    semesterOrganization: VERIFIED_ELEARNING_SEMESTERS,
  },
};

/** Retourne les informations vérifiées (stages, scolarité, portail et passerelles) pour chaque filière */
export function getVerifiedTrackEnrichment(track: FormationTrack): VerifiedTrackEnrichment {
  const override = TRACK_BRIDGE_DETAILS[track.slug] ?? {
    nextTrackSlugs: [],
    bridgesNote:
      'Accompagnement à la poursuite d’études en Master ou vers les certifications complémentaires auprès de la direction des études.',
  };

  const isMaster = track.cycle === 'Master (BAC+5)';

  return {
    paymentSchedule:
      override.paymentSchedule ??
      getTrackPaymentScheduleText({
        slug: track.slug,
        cycle: track.cycle,
        category: track.tuitionCategory,
      }),
    studentPortalNote: override.studentPortalNote ?? VERIFIED_PORTAL_NOTE,
    stageSummary:
      override.stageSummary ??
      (isMaster ? VERIFIED_MASTER_STAGE : VERIFIED_LICENCE_STAGE),
    defenseSummary:
      override.defenseSummary ??
      (isMaster ? VERIFIED_MASTER_DEFENSE : VERIFIED_LICENCE_DEFENSE),
    nextTrackSlugs: override.nextTrackSlugs,
    bridgesNote: override.bridgesNote,
    semesterOrganization:
      override.semesterOrganization ??
      (isMaster ? VERIFIED_MASTER_SEMESTERS : VERIFIED_LICENCE_SEMESTERS),
  };
}
