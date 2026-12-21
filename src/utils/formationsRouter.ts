import type { FormationTrack } from '../data/formationsCatalog';

export const ALL_FORMATIONS_CYCLE = 'Toutes';
export const ALL_FORMATIONS_DOMAIN = 'Tous les domaines';

/** Normalize cycle filter strings robustly */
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

/** Extract unique domain filters in display order */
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

/** Normalize string for accent- and case-insensitive matching */
function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/** Filter filières by cycle and/or academic domain */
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

/** Filter filières by cycle, domain, and optional instant text query */
export function searchFormationsCatalog(
  tracks: readonly FormationTrack[],
  cycle: string = ALL_FORMATIONS_CYCLE,
  domain: string = ALL_FORMATIONS_DOMAIN,
  query: string = ''
): FormationTrack[] {
  const byMeta = filterFormationsCatalog(tracks, cycle, domain);
  const needle = normalizeSearchText(query);
  if (!needle) return byMeta;

  return byMeta.filter((track) => {
    const haystack = normalizeSearchText(
      `${track.code} ${track.title} ${track.domain} ${track.cycle} ${track.excerpt}`
    );
    return haystack.includes(needle);
  });
}

/** Build a canonical root-relative URL for /formations or /formations/<slug> */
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

/** Return neighboring tracks and up to 3 related filières for academic continuity */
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
