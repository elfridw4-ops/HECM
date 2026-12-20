/** Pure carousel index helpers for the 10-campus hero showcase */

export function normalizeCarouselIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function stepCarouselIndex(
  current: number,
  delta: number,
  total: number
): number {
  return normalizeCarouselIndex(current + delta, total);
}

export function formatCarouselCounter(index: number, total: number): string {
  const safeTotal = Math.max(0, total);
  if (safeTotal === 0) return '00 / 00';
  const safeIndex = normalizeCarouselIndex(index, safeTotal);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(safeIndex + 1)} / ${pad(safeTotal)}`;
}

export type CampusZoneFilter = 'Tous' | 'Sud' | 'Centre' | 'Nord';

export const CAMPUS_ZONE_FILTERS: readonly CampusZoneFilter[] = [
  'Tous',
  'Sud',
  'Centre',
  'Nord',
];

const CAMPUS_ZONE_BY_ID: Record<string, Exclude<CampusZoneFilter, 'Tous'>> = {
  jericho: 'Sud',
  akpakpa: 'Sud',
  'abomey-calavi': 'Sud',
  atrokpocodji: 'Sud',
  'porto-novo': 'Sud',
  bohicon: 'Centre',
  aplahoue: 'Centre',
  parakou: 'Nord',
  natitingou: 'Nord',
  kandi: 'Nord',
};

export function getCampusZone(id: string): Exclude<CampusZoneFilter, 'Tous'> {
  return CAMPUS_ZONE_BY_ID[id] ?? 'Sud';
}

export function filterCampusesByZone<T extends { id: string }>(
  items: readonly T[],
  zone: CampusZoneFilter
): T[] {
  if (zone === 'Tous') return [...items];
  return items.filter((item) => getCampusZone(item.id) === zone);
}
