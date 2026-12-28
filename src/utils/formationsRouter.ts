import type { FormationTrack } from '../data/formationsCatalog';

export const ALL_FORMATIONS_CYCLE = 'Toutes';
export const ALL_FORMATIONS_DOMAIN = 'Tous les domaines';

export interface CatalogBreakdown {
  licenceCount: number;
  masterCount: number;
  specialCount: number;
  totalEntries: number;
}

/** Calcule la répartition exacte par cycle sans additionner artificiellement Licence et Master comme des filières indépendantes */
export function getCatalogBreakdown(tracks: readonly FormationTrack[]): CatalogBreakdown {
  let licenceCount = 0;
  let masterCount = 0;
  let specialCount = 0;

  for (const track of tracks) {
    if (track.cycle === 'Licence (BAC+3)') {
      licenceCount += 1;
    } else if (track.cycle === 'Master (BAC+5)') {
      masterCount += 1;
    } else {
      specialCount += 1;
    }
  }

  return {
    licenceCount,
    masterCount,
    specialCount,
    totalEntries: licenceCount + masterCount + specialCount,
  };
}

/** Normalise les filtres de cycle de manière robuste */
export function getFormationCycles(tracks: readonly FormationTrack[]): string[] {
  const seen = new Set<string>();
  const cycles: string[] = [ALL_FORMATIONS_CYCLE];
  for (const track of tracks) {
    if (track.cycle && !seen.has(track.cycle)) {
      seen.add(track.cycle);
      cycles.push(track.cycle);
    }
  }
  return cycles;
}

/** Extrait les filtres de domaine uniques dans l’ordre d’affichage */
export function getFormationDomains(tracks: readonly FormationTrack[]): string[] {
  const seen = new Set<string>();
  const domains: string[] = [ALL_FORMATIONS_DOMAIN];
  for (const track of tracks) {
    if (track.domain && !seen.has(track.domain)) {
      seen.add(track.domain);
      domains.push(track.domain);
    }
  }
  return domains;
}

/** Normalise une chaîne pour une recherche insensible aux accents, à la ponctuation et à la casse */
function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_/'’&]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Synonymes de domaines et mots-clés métiers pour les filières dont l’intitulé officiel
 * est plus large ou institutionnel (ex. « cybersécurité » -> SSI / RIT).
 */
const FORMATION_DOMAIN_KEYWORDS: Record<string, string> = {
  'licence-fca': 'comptable expert comptable audit finance tresorerie fiscalite syscohada',
  'licence-bfa': 'banque finance assurance microfinance credit bourse sfd',
  'licence-mcc': 'marketing digital communication publicite commerce vente negociation',
  'licence-grh': 'rh ressources humaines paie recrutement personnel management social',
  'licence-egp': 'entrepreneuriat creation entreprise projet startup business plan',
  'licence-tl': 'transport logistique supply chain transit douane portuaire fret',
  'licence-th': 'tourisme agence voyages billetterie guide touristique hotellerie',
  'licence-jl': 'journalisme presse media radio television reportage redacteur',
  'licence-ad': 'assistant direction secretariat bureautique office manager',
  'licence-sjp': 'droit juridique juriste sciences politiques avocat notaire ohada',
  'licence-se': 'economie econometrie macroeconomie statistiques developpement',
  'licence-gcl': 'mairie commune collectivite territoriale decentralisation',
  'licence-gpm': 'marches publics appels offres commande publique achats dao',
  'licence-ri': 'relations internationales diplomatie ong cooperation internationale ambassade',
  'licence-gi': 'developpement programmation code informatique logiciel web mobile fullstack data base de donnees',
  'licence-rit': 'reseaux telecommunications telecom internet fibre cisco cloud infrastructure cybersecurite',
  'licence-ssi': 'cybersecurite cyber securite informatique cyberdefense hacking ethique pentest soc cryptographie pare feu',
  'licence-genie-civil': 'btp batiment construction travaux publics chantier route pont architecture',
  'licence-geometre-topographe': 'geometre topographie cadastre foncier cartographie sig arpenteur',
  'licence-geer': 'energie renouvelable solaire photovoltaique electricite electrotechnique',
  'licence-ea': 'eau assainissement hydraulique forage environnement traitement hygiene',
  'licence-hr': 'hotellerie restauration cuisine gastronomie service chef hebergement',
  'licence-fc': 'froid climatisation frigorifique hvac thermique maintenance',
  'licence-cqga': 'controle qualite agroalimentaire alimentation haccp norme laboratoire nutrition',
  'licence-ab': 'analyses biomedicales biologie medicale sante laboratoire sang diagnostic',
  'master-audit-controle-gestion': 'audit controle de gestion finance comptable commissaire aux comptes',
  'master-fiscalite': 'fiscalite impots douane droit fiscal conseil dgi',
  'master-marketing-publicite': 'marketing digital communication publicite marque chef de produit',
  'master-management-projets': 'gestion de projet chef de projet pmo ong suivi evaluation',
  'master-grh': 'rh directeur ressources humaines talent paie droit social',
  'master-banque-assurance': 'banque assurance risque finance gestion actifs bceao',
  'master-droit-affaires': 'droit des affaires juriste entreprise ohada contrats arbitrage',
  'master-sciences-economiques': 'economie politique economique econometrie recherche statistique',
  'master-gestion-collectivites-locales': 'mairie commune collectivite territoriale administration publique',
  'master-passation-marches': 'marches publics prmp appel offres achats commande publique',
  'master-genie-informatique': 'genie informatique ingenierie logicielle intelligence artificielle ia data science cloud devops cybersecurite',
  'master-tourisme': 'tourisme hotellerie patrimoine accueil tourisme durable',
  'master-journalisme': 'journalisme grand reporter media redaction investigation presse',
  'master-transport-logistique': 'transport logistique supply chain portuaire douane maritime',
  'master-analyses-biomedicales': 'biologie medicale analyses biomedicales laboratoire sante iso 15189',
  'mobilite-shandong-1-2-1': 'chine shandong mobilite internationale robotique bourse informatique',
  'e-learning-hecm': 'elearning e learning foad cours en ligne distance numerique icdl',
};

/** Filtre les filières par cycle et/ou domaine académique */
export function filterFormationsCatalog(
  tracks: readonly FormationTrack[],
  cycle: string = ALL_FORMATIONS_CYCLE,
  domain: string = ALL_FORMATIONS_DOMAIN
): FormationTrack[] {
  return tracks.filter((track) => {
    const cycleMatch =
      !cycle || cycle === ALL_FORMATIONS_CYCLE || track.cycle === cycle;
    const domainMatch =
      !domain || domain === ALL_FORMATIONS_DOMAIN || track.domain === domain;
    return cycleMatch && domainMatch;
  });
}

/** Filtre les filières par cycle, domaine et recherche instantanée sur tous les champs et mots-clés */
export function searchFormationsCatalog(
  tracks: readonly FormationTrack[],
  cycle: string = ALL_FORMATIONS_CYCLE,
  domain: string = ALL_FORMATIONS_DOMAIN,
  query: string = ''
): FormationTrack[] {
  const byMeta = filterFormationsCatalog(tracks, cycle, domain);
  const needle = normalizeSearchText(query);
  if (!needle) return byMeta;

  const tokens = needle.split(' ').filter(Boolean);

  return byMeta.filter((track) => {
    const pillarsText = track.curriculumPillars
      .map((pillar) => `${pillar.title} ${pillar.topics.join(' ')}`)
      .join(' ');
    const keywordsText = FORMATION_DOMAIN_KEYWORDS[track.slug] ?? '';
    const haystack = normalizeSearchText(
      [
        track.code,
        track.title,
        track.domain,
        track.cycle,
        track.excerpt,
        track.schedule,
        track.imageCaption,
        track.overview.join(' '),
        pillarsText,
        track.debouches.join(' '),
        keywordsText,
      ].join(' ')
    );

    if (haystack.includes(needle)) return true;
    return tokens.every((token) => haystack.includes(token));
  });
}

/** Construit une URL canonique relative à la racine pour /formations ou /formations/<slug> */
export function buildFormationsUrl(
  slug?: string,
  cycle?: string,
  domain?: string
): string {
  if (slug) {
    return `/formations/${encodeURIComponent(slug)}`;
  }

  const params = new URLSearchParams();
  if (cycle && cycle !== ALL_FORMATIONS_CYCLE) {
    params.set('cycle', cycle);
  }
  if (domain && domain !== ALL_FORMATIONS_DOMAIN) {
    params.set('domaine', domain);
  }
  const qs = params.toString();
  return qs ? `/formations?${qs}` : '/formations';
}

/** Retourne les filières voisines et jusqu’à 3 parcours proches pour la continuité académique */
export function getAdjacentFormations(
  tracks: readonly FormationTrack[],
  currentSlug: string
): {
  previous: FormationTrack | null;
  next: FormationTrack | null;
  related: FormationTrack[];
} {
  const idx = tracks.findIndex((t) => t.slug === currentSlug);
  if (idx === -1) {
    return { previous: null, next: null, related: tracks.slice(0, 3) };
  }

  const current = tracks[idx];
  const previous = idx > 0 ? tracks[idx - 1] : null;
  const next = idx < tracks.length - 1 ? tracks[idx + 1] : null;

  const others = tracks.filter((t) => t.slug !== current.slug);
  const sameDomain = others.filter((t) => t.domain === current.domain);
  const sameCycle = others.filter(
    (t) => t.domain !== current.domain && t.cycle === current.cycle
  );
  const remaining = others.filter(
    (t) => t.domain !== current.domain && t.cycle !== current.cycle
  );
  const related = [...sameDomain, ...sameCycle, ...remaining].slice(0, 3);

  return { previous, next, related };
}
