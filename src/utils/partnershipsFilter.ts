import type {
  CompletedInternshipRecord,
  PartnerRecord,
} from '../data/partnerships';

export const ALL_PARTNER_SECTORS = 'Tous';
export const ALL_INTERNSHIP_POLES = 'Toutes les filières';

export function getPartnerSectors(partners: readonly PartnerRecord[]): string[] {
  const seen = new Set<string>();
  const sectors: string[] = [ALL_PARTNER_SECTORS];
  for (const partner of partners) {
    if (partner.sector && !seen.has(partner.sector)) {
      seen.add(partner.sector);
      sectors.push(partner.sector);
    }
  }
  return sectors;
}

export function filterPartnersBySector(
  partners: readonly PartnerRecord[],
  sector: string
): PartnerRecord[] {
  if (!sector || sector === ALL_PARTNER_SECTORS) {
    return [...partners];
  }
  return partners.filter((partner) => partner.sector === sector);
}

export function getPartnersWithOfficialLogo(
  partners: readonly PartnerRecord[]
): PartnerRecord[] {
  return partners.filter((partner) => Boolean(partner.logoSrc));
}

export function getInternshipPoles(
  internships: readonly CompletedInternshipRecord[]
): string[] {
  const seen = new Set<string>();
  const poles: string[] = [ALL_INTERNSHIP_POLES];
  for (const item of internships) {
    if (item.pole && !seen.has(item.pole)) {
      seen.add(item.pole);
      poles.push(item.pole);
    }
  }
  return poles;
}

export function filterInternshipsByPole(
  internships: readonly CompletedInternshipRecord[],
  pole: string
): CompletedInternshipRecord[] {
  if (!pole || pole === ALL_INTERNSHIP_POLES) {
    return [...internships];
  }
  return internships.filter((item) => item.pole === pole);
}
