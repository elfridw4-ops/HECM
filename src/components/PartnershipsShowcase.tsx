import React, { useState } from 'react';
import {
  COMPLETED_INTERNSHIPS,
  PARTNER_RECORDS,
  PartnerLogoSurface,
  PartnerRecord,
} from '../data/partnerships';
import {
  ALL_INTERNSHIP_POLES,
  ALL_PARTNER_SECTORS,
  filterInternshipsByPole,
  filterPartnersBySector,
  getInternshipPoles,
  getPartnerSectors,
  getPartnersWithOfficialLogo,
} from '../utils/partnershipsFilter';

function getLogoFrameClass(surface: PartnerLogoSurface = 'light'): string {
  if (surface === 'dark') {
    return 'bg-[#0B2A1C] border border-[#0B2A1C] text-[#F6F3EC]';
  }
  if (surface === 'teal') {
    return 'bg-[#007680] border border-[#007680] text-white';
  }
  return 'bg-white border border-[#14181A]/12 text-[#14181A]';
}

const PartnerLogoMark: React.FC<{
  partner: PartnerRecord;
  compact?: boolean;
}> = ({ partner, compact = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const surface = partner.logoSurface ?? 'light';
  const frameClass = getLogoFrameClass(surface);

  if (partner.logoSrc && !imgFailed) {
    return (
      <div
        className={`${
          compact ? 'h-16 px-4' : 'h-24 px-5'
        } w-full rounded-sm flex items-center justify-center overflow-hidden ${frameClass}`}
      >
        <img
          src={partner.logoSrc}
          alt={`Logo officiel de ${partner.name}`}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${
            compact ? 'max-h-11' : 'max-h-16'
          } max-w-full w-auto object-contain rounded-[2px]`}
        />
      </div>
    );
  }

  return (
    <div
      className={`${
        compact ? 'h-16 px-4' : 'h-24 px-5'
      } w-full rounded-sm bg-[#F6F3EC] border border-[#14181A]/12 flex items-center justify-between gap-3`}
      aria-hidden="true"
    >
      <span className="font-display text-[22px] tracking-[0.04em] text-[#0B2A1C]">
        {partner.monogram}
      </span>
      <span className="text-[12px] uppercase tracking-[0.08em] text-[#4A524E] truncate">
        {partner.sector}
      </span>
    </div>
  );
};

export const PartnershipsShowcase: React.FC = () => {
  const [activeSector, setActiveSector] = useState<string>(ALL_PARTNER_SECTORS);
  const [activePole, setActivePole] = useState<string>(ALL_INTERNSHIP_POLES);

  const logoPartners = getPartnersWithOfficialLogo(PARTNER_RECORDS);
  const sectors = getPartnerSectors(PARTNER_RECORDS);
  const filteredPartners = filterPartnersBySector(PARTNER_RECORDS, activeSector);

  const internshipPoles = getInternshipPoles(COMPLETED_INTERNSHIPS);
  const filteredInternships = filterInternshipsByPole(
    COMPLETED_INTERNSHIPS,
    activePole
  );

  return (
    <>
      {/* BANDEAU A — Partenaires officiels & conventions école-entreprise */}
      <section
        id="partenaires"
        aria-labelledby="partners-network-heading"
        data-testid="partners-section"
        className="scroll-mt-[92px] bg-[#F6F3EC] py-20 px-[4.4%] border-b border-[#14181A]/10"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[760px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
              Partenaires officiels & conventions
            </p>
            <h2
              id="partners-network-heading"
              className="mt-2 font-display text-[clamp(2rem,3.3vw,3.05rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]"
            >
              Un réseau d’écoles et d’entreprises engagé pour l’insertion.
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#4A524E]">
              Des accords académiques en France, au Canada, en Chine et au Niger, appuyés par des conventions école-entreprise au Bénin signées notamment en septembre 2021, octobre 2024 et juillet 2025.
            </p>
          </div>

          {/* Galerie des logos officiels vérifiés */}
          <div className="mt-12">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-4 border-b border-[#14181A]/12">
              <h3 className="font-display text-[24px] leading-tight text-[#14181A]">
                Organismes & partenaires à l’affiche
              </h3>
              <p className="text-[14px] text-[#4A524E] tabular-nums">
                {logoPartners.length} identités officielles vérifiées
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {logoPartners.map((partner) => (
                <article
                  key={partner.id}
                  className="bg-white border border-[#14181A]/12 rounded-sm p-5 flex flex-col justify-between gap-4"
                >
                  <PartnerLogoMark partner={partner} />
                  <div>
                    <p className="text-[13px] font-medium text-[#00743A]">
                      {partner.sector}
                      <span aria-hidden="true" className="text-[#4A524E]">
                        {' · '}
                      </span>
                      <span className="text-[#4A524E]">{partner.location}</span>
                    </p>
                    <h4 className="mt-1 font-medium text-[18px] leading-snug text-[#14181A]">
                      {partner.name}
                    </h4>
                    <p className="mt-1.5 text-[14px] leading-[1.55] text-[#4A524E]">
                      {partner.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Répertoire complet filtrable par secteur */}
          <div className="mt-16 pt-12 border-t border-[#14181A]/12">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
              <div>
                <h3 className="font-display text-[28px] leading-tight text-[#14181A]">
                  Répertoire complet des partenaires
                </h3>
                <p className="mt-1 text-[15px] text-[#4A524E] tabular-nums">
                  {filteredPartners.length}{' '}
                  {filteredPartners.length > 1
                    ? 'structures affichées'
                    : 'structure affichée'}{' '}
                  sur {PARTNER_RECORDS.length} conventions recensées
                </p>
              </div>

              <div
                role="group"
                aria-label="Filtrer les partenaires par secteur"
                className="flex flex-wrap items-center gap-2"
              >
                {sectors.map((sector) => {
                  const isActive = activeSector === sector;
                  return (
                    <button
                      key={sector}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveSector(sector)}
                      className={`px-3.5 py-2 min-h-[40px] text-[14px] font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-ring-light transition-colors ${
                        isActive
                          ? 'bg-[#0B2A1C] text-[#F6F3EC] font-semibold'
                          : 'bg-white text-[#14181A] border border-[#14181A]/16 hover:border-[#00743A]'
                      }`}
                    >
                      {sector}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPartners.map((partner) => (
                <article
                  key={partner.id}
                  className="bg-white border border-[#14181A]/12 rounded-sm p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <PartnerLogoMark partner={partner} compact />
                    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#4A524E]">
                      <span className="font-semibold text-[#00743A]">
                        {partner.sector}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{partner.agreementDate}</span>
                    </div>
                    <h4 className="mt-1.5 font-medium text-[18px] leading-snug text-[#14181A]">
                      {partner.name}
                    </h4>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#4A524E]">
                      {partner.summary}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-[#14181A]/10 text-[13px] text-[#4A524E]">
                    {partner.location}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BANDEAU B — Terrains de stages et mémoires déjà effectués */}
      <section
        id="stages-realises"
        aria-labelledby="completed-internships-heading"
        data-testid="internships-section"
        className="scroll-mt-[92px] bg-white py-20 px-[4.4%] border-b border-[#14181A]/10"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-[700px]">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                Terrains de stage attestés
              </p>
              <h2
                id="completed-internships-heading"
                className="mt-2 font-display text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]"
              >
                Stages et mémoires déjà réalisés par nos promotions.
              </h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-[#4A524E]">
                Exemples vérifiés dans les dépôts académiques publics (rapports de stage BTS/Licence et mémoires soutenus) attestant l’accueil des étudiants HECM dans les entreprises et administrations du Bénin.
              </p>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filtrer les stages réalisés par pôle de formation"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {internshipPoles.map((pole) => {
              const isActive = activePole === pole;
              return (
                <button
                  key={pole}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActivePole(pole)}
                  className={`px-3.5 py-2 min-h-[40px] text-[14px] font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-ring-light transition-colors ${
                    isActive
                      ? 'bg-[#0B2A1C] text-[#F6F3EC] font-semibold'
                      : 'bg-[#F6F3EC] text-[#14181A] border border-[#14181A]/14 hover:border-[#00743A]'
                  }`}
                >
                  {pole}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredInternships.map((item) => (
              <article
                key={item.id}
                className="pt-6 border-t-2 border-[#00743A] flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#00743A]">
                    {item.pole}
                    <span aria-hidden="true" className="text-[#4A524E]">
                      {' · '}
                    </span>
                    <span className="font-normal text-[#4A524E]">
                      {item.location}
                    </span>
                  </p>
                  <h3 className="mt-2 font-display text-[25px] leading-[1.18] text-[#14181A]">
                    {item.organization}
                  </h3>
                  <p className="mt-2 text-[14px] font-medium text-[#14181A]">
                    {item.trackLabel}
                  </p>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A524E]">
                    {item.topicSummary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#14181A]/10 text-[13px] text-[#4A524E]">
                  <span>{item.deliverableType}</span>
                  <span aria-hidden="true">{' · '}</span>
                  <span>{item.sourceArchive}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
