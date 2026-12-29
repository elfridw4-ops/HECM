import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Phone,
  Play,
  X,
} from 'lucide-react';
import { SiteContent } from '../i18n/content';
import {
  BENIN_DEPARTMENT_PATHS,
  BENIN_LAGOON_PATHS,
  BENIN_OUTLINE_PATH,
} from '../utils/beninMapPaths';
import {
  CAMPUS_ZONE_FILTERS,
  CampusZoneFilter,
  filterCampusesByZone,
  formatCarouselCounter,
  getCampusZone,
  stepCarouselIndex,
} from '../utils/campusCarousel';
import { HeritageSection } from './HeritageSection';

interface CampusPageProps {
  campusContent: SiteContent['campus'];
  voicesContent: SiteContent['voices'];
  onNavigate: (url: string) => void;
  onOpenEnrol: () => void;
  reducedMotion: boolean;
}

export const CampusPage: React.FC<CampusPageProps> = ({
  campusContent,
  voicesContent,
  onNavigate,
  onOpenEnrol,
  reducedMotion,
}) => {
  const items = campusContent.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [zone, setZone] = useState<CampusZoneFilter>('Tous');
  const [pulseId, setPulseId] = useState<string | null>(null);
  const [loadedReelIds, setLoadedReelIds] = useState<Record<string, boolean>>({});

  const activeCampus = items[activeIndex] ?? items[0];
  const filteredItems = filterCampusesByZone(items, zone);

  const selectById = (id: string) => {
    const idx = items.findIndex((c) => c.id === id);
    if (idx !== -1) {
      setActiveIndex(idx);
      setPulseId(null);
      requestAnimationFrame(() => setPulseId(id));
    }
  };

  const stepHero = (delta: number) => {
    const nextIdx = stepCarouselIndex(activeIndex, delta, items.length);
    setActiveIndex(nextIdx);
    const nextId = items[nextIdx]?.id;
    if (nextId) {
      setPulseId(null);
      requestAnimationFrame(() => setPulseId(nextId));
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(url);
  };

  const orderedPins = [
    ...items.filter((c) => c.id !== activeCampus.id),
    ...items.filter((c) => c.id === activeCampus.id),
  ];

  return (
    <div className="bg-[#F6F3EC] text-[#14181A]">
      {/* HÉROS — Carrousel architectural 01/10 sur Vert Nuit */}
      <header
        className="bg-[#0B2A1C] text-[#F6F3EC] pt-[116px] pb-12 px-[4.4%]"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') stepHero(-1);
          else if (e.key === 'ArrowRight') stepHero(1);
        }}
      >
        <div className="max-w-[1320px] mx-auto">
          {/* Ligne supérieure : fil d’Ariane, titre, compteur et commandes */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <nav aria-label="Fil d’Ariane" className="text-[14px] text-[#F6F3EC]/80">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <a
                      href="/"
                      onClick={(e) => handleNavClick(e, '/')}
                      className="hover:text-white underline-offset-4 hover:underline focus-ring-dark rounded-sm"
                    >
                      Accueil
                    </a>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-[#F6F3EC] font-medium">
                    Campus
                  </li>
                </ol>
              </nav>

              <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00A54F]">
                Réseau national · {items.length} implantations officielles
              </p>

              <h1 className="mt-2 font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.06] tracking-[-0.015em] text-[#F6F3EC] [text-wrap:balance]">
                <span>Près de chez vous, </span>
                <span className="italic">partout au Bénin.</span>
              </h1>
            </div>

            {/* Compteur du carrousel et boutons précédent / suivant */}
            <div className="flex items-center gap-4 shrink-0">
              <span
                aria-live="polite"
                className="font-display text-[30px] leading-none text-[#F6F3EC] tabular-nums"
              >
                {formatCarouselCounter(activeIndex, items.length)}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepHero(-1)}
                  aria-label="Campus précédent"
                  className="btn-hecm inline-flex items-center justify-center w-11 h-11 rounded border border-[#F6F3EC]/35 text-[#F6F3EC] hover:bg-[#00743A] hover:border-[#00743A] cursor-pointer focus-ring-dark"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepHero(1)}
                  aria-label="Campus suivant"
                  className="btn-hecm inline-flex items-center justify-center w-11 h-11 rounded border border-[#F6F3EC]/35 text-[#F6F3EC] hover:bg-[#00743A] hover:border-[#00743A] cursor-pointer focus-ring-dark"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Grande photographie réelle encadrée du campus */}
          <div className="mt-8 overflow-hidden rounded-sm bg-[#0B2A1C] border border-[#F6F3EC]/16">
            <div className="relative aspect-[16/10] sm:aspect-[16/8.2] lg:aspect-[21/9.5] w-full overflow-hidden bg-[#0B2A1C]">
              {items.map((campus, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <img
                    key={campus.id}
                    src={campus.imageSrc}
                    alt={`Façade réelle du ${campus.name} à ${campus.city} — ${campus.address}`}
                    width={1400}
                    height={700}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    aria-hidden={!isCurrent}
                    className="absolute inset-0 w-full h-full object-cover object-[50%_30%]"
                    style={{
                      opacity: isCurrent ? 1 : 0,
                      pointerEvents: isCurrent ? 'auto' : 'none',
                      transitionProperty: reducedMotion ? 'none' : 'opacity',
                      transitionDuration: '320ms',
                      transitionTimingFunction: 'var(--ease-sceau)',
                    }}
                  />
                );
              })}

              {/* Dégradé inférieur de lisibilité (sur ordinateur uniquement) */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden md:block absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,42,28,0.06) 0%, rgba(11,42,28,0.22) 42%, rgba(11,42,28,0.78) 72%, rgba(11,42,28,0.96) 100%)',
                }}
              />

              {/* Métadonnées du campus actif en surimpression (ordinateur uniquement) */}
              <div
                aria-live="polite"
                className="hidden md:flex absolute inset-x-0 bottom-0 p-8 lg:p-10 items-end justify-between gap-6"
              >
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F6F3EC]/85 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-[#00A54F]" aria-hidden="true" />
                    <span>{getCampusZone(activeCampus.id)} · {activeCampus.city}</span>
                  </p>
                  <h2 className="mt-1.5 font-display text-[38px] lg:text-[44px] leading-[1.06] text-[#F6F3EC]">
                    {activeCampus.name}
                  </h2>
                  <p className="mt-1.5 text-[16px] text-[#F6F3EC]/92 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#00A54F] shrink-0" aria-hidden="true" />
                    <span>{activeCampus.address}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {activeCampus.phone && (
                    <a
                      href={activeCampus.phoneHref}
                      className="inline-flex items-center gap-2 bg-[#0B2A1C]/90 hover:bg-[#00552B] border border-[#F6F3EC]/35 text-[#F6F3EC] text-[14px] font-medium px-4 py-2.5 min-h-[44px] rounded tabular-nums focus-ring-dark"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{activeCampus.phone.split(' / ')[0]}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={onOpenEnrol}
                    className="btn-hecm bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-dark"
                  >
                    S’inscrire sur ce campus
                  </button>
                </div>
              </div>
            </div>

            {/* Métadonnées du campus actif sous la photo sur mobile (façade dégagée) */}
            <div
              aria-live="polite"
              className="md:hidden p-5 border-t border-[#F6F3EC]/16 bg-[#0B2A1C] flex flex-col gap-4"
            >
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F6F3EC]/80 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#00A54F]" aria-hidden="true" />
                  <span>{getCampusZone(activeCampus.id)} · {activeCampus.city}</span>
                </p>
                <h2 className="mt-1 font-display text-[30px] leading-[1.08] text-[#F6F3EC]">
                  {activeCampus.name}
                </h2>
                <p className="mt-1.5 text-[15px] text-[#F6F3EC]/88 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#00A54F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{activeCampus.address}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {activeCampus.phone && (
                  <a
                    href={activeCampus.phoneHref}
                    className="inline-flex items-center gap-2 bg-transparent hover:bg-[#00552B] border border-[#F6F3EC]/35 text-[#F6F3EC] text-[14px] font-medium px-4 py-2.5 min-h-[44px] rounded tabular-nums focus-ring-dark"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{activeCampus.phone.split(' / ')[0]}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onOpenEnrol}
                  className="btn-hecm bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-dark"
                >
                  S’inscrire sur ce campus
                </button>
              </div>
            </div>
          </div>

          {/* Bandeau d’accès rapide aux 10 campus */}
          <div
            role="tablist"
            aria-label="Choisir l’un des 10 campus HECM"
            className="mt-5 grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2"
          >
            {items.map((campus, idx) => {
              const isCurrent = idx === activeIndex;
              const shortName = campus.name.replace('Campus ', '');
              return (
                <button
                  key={campus.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => selectById(campus.id)}
                  className={`text-left px-2.5 py-2 border-t-2 cursor-pointer focus-ring-dark transition-colors ${
                    isCurrent
                      ? 'border-[#00A54F] text-[#F6F3EC]'
                      : 'border-[#F6F3EC]/18 text-[#F6F3EC]/72 hover:text-[#F6F3EC] hover:border-[#F6F3EC]/50'
                  }`}
                >
                  <span className="block text-[11px] font-semibold tabular-nums text-[#00A54F]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="block text-[12px] font-medium truncate">
                    {shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* BANDEAU 2 — Carte interactive du Bénin et registre filtré par zone */}
      <section aria-labelledby="campus-map-heading" className="bg-[#F6F3EC] py-20 px-[4.4%] border-b border-[#14181A]/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                Registre géographique
              </p>
              <h2
                id="campus-map-heading"
                className="mt-2 font-display text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A]"
              >
                Carte & coordonnées directes.
              </h2>
            </div>

            {/* Onglets de filtre par zone (style souligné) */}
            <div role="tablist" aria-label="Filtrer les campus par zone" className="flex flex-wrap items-center gap-5 border-b border-[#14181A]/14">
              {CAMPUS_ZONE_FILTERS.map((z) => {
                const isSelected = z === zone;
                return (
                  <button
                    key={z}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setZone(z)}
                    className={`pb-2.5 text-[15px] font-medium border-b-2 -mb-px cursor-pointer focus-ring-light ${
                      isSelected
                        ? 'border-[#00743A] text-[#00743A] font-semibold'
                        : 'border-transparent text-[#4A524E] hover:text-[#14181A]'
                    }`}
                  >
                    {z}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-10 lg:gap-14 items-start">
            {/* Répertoire filtré des campus */}
            <div className="order-2 lg:order-1">
              <ul className="divide-y divide-[#14181A]/12 border-t border-b border-[#14181A]/12">
                {filteredItems.map((item) => {
                  const realIdx = items.findIndex((c) => c.id === item.id);
                  const isActive = item.id === activeCampus.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => selectById(item.id)}
                        onMouseEnter={() => selectById(item.id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`w-full text-left py-4 px-4 -mx-4 rounded-sm grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-x-5 gap-y-1 items-baseline cursor-pointer focus-ring-light ${
                          isActive ? 'bg-white shadow-[0_4px_16px_rgba(11,42,28,0.06)]' : 'hover:bg-white/60'
                        }`}
                      >
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`text-[13px] font-semibold tabular-nums ${
                              isActive ? 'text-[#B5121B]' : 'text-[#00743A]'
                            }`}
                          >
                            {String(realIdx + 1).padStart(2, '0')}
                          </span>
                          <div>
                            <span className="font-medium text-[17px] text-[#14181A]">
                              {item.name}
                            </span>
                            <span className="ml-2 text-[14px] text-[#4A524E]">
                              · {item.city}
                            </span>
                          </div>
                        </div>

                        <div className="sm:text-right text-[14px] text-[#4A524E]">
                          <p>{item.address}</p>
                          {item.phone ? (
                            <p className="mt-0.5 tabular-nums text-[#00743A] font-medium">
                              {item.phone}
                            </p>
                          ) : (
                            <p className="mt-0.5 text-[13px] text-[#4A524E]">
                              {item.statusNote}
                            </p>
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-6 text-[15px] leading-[1.55] text-[#4A524E]">
                {campusContent.adminNote}
              </p>
            </div>

            {/* Carte SVG interactive du Bénin */}
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="w-full max-w-[440px] bg-white border border-[#14181A]/12 rounded-sm p-5">
                <svg
                  viewBox="48 12 304 490"
                  className="w-full h-auto max-h-[420px]"
                  role="img"
                  aria-label={campusContent.mapAriaLabel}
                >
                  <defs>
                    <clipPath id="campus-page-benin-clip">
                      <path d={BENIN_OUTLINE_PATH} />
                    </clipPath>
                  </defs>

                  <g stroke="#14181A" strokeOpacity="0.055" strokeWidth="1">
                    <line x1="115" y1="12" x2="115" y2="500" />
                    <line x1="200" y1="12" x2="200" y2="500" />
                    <line x1="285" y1="12" x2="285" y2="500" />
                    <line x1="48" y1="120" x2="352" y2="120" />
                    <line x1="48" y1="245" x2="352" y2="245" />
                    <line x1="48" y1="370" x2="352" y2="370" />
                  </g>

                  <path d={BENIN_OUTLINE_PATH} fill="#0B2A1C" fillOpacity="0.065" />

                  <g clipPath="url(#campus-page-benin-clip)">
                    {BENIN_DEPARTMENT_PATHS.map((d, index) => (
                      <path
                        key={index}
                        d={d}
                        fill="none"
                        stroke="#0B2A1C"
                        strokeOpacity="0.18"
                        strokeWidth="0.9"
                        strokeLinejoin="round"
                      />
                    ))}
                    {BENIN_LAGOON_PATHS.map((d, index) => (
                      <path
                        key={`lagoon-${index}`}
                        d={d}
                        fill="#00743A"
                        fillOpacity="0.14"
                        stroke="#00743A"
                        strokeOpacity="0.35"
                        strokeWidth="0.7"
                        strokeLinejoin="round"
                      />
                    ))}
                  </g>

                  <path
                    d={BENIN_OUTLINE_PATH}
                    fill="none"
                    stroke="#0B2A1C"
                    strokeOpacity="0.62"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />

                  <g
                    fill="#14181A"
                    fillOpacity="0.82"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    fontFamily="'IBM Plex Sans', sans-serif"
                    fontSize="10"
                    fontWeight="500"
                  >
                    <text x="256" y="119">Kandi</text>
                    <text x="122" y="179" textAnchor="end">Natitingou</text>
                    <text x="234" y="250">Parakou</text>
                    <text x="172" y="407" textAnchor="end">Bohicon</text>
                    <text x="146" y="427" textAnchor="end">Azovè (Aplahoué)</text>
                    <text x="234" y="456">Porto-Novo</text>
                    <text x="206" y="481" textAnchor="middle">Cotonou</text>
                  </g>

                  {orderedPins.map((item) => {
                    const isActive = item.id === activeCampus.id;
                    const isPulsing = item.id === pulseId && !reducedMotion;
                    const inZone = zone === 'Tous' || getCampusZone(item.id) === zone;
                    return (
                      <g
                        key={item.id}
                        opacity={inZone ? 1 : 0.25}
                        className={isPulsing ? 'animate-pin-pulse' : ''}
                      >
                        <circle
                          cx={item.svgX}
                          cy={item.svgY}
                          r={isActive ? 12 : 7.5}
                          fill={isActive ? '#B5121B' : '#00743A'}
                          fillOpacity={isActive ? 0.22 : 0.14}
                          pointerEvents="none"
                        />
                        <circle
                          cx={item.svgX}
                          cy={item.svgY}
                          r={isActive ? 5.6 : 4}
                          fill={isActive ? '#B5121B' : '#00743A'}
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                          className="cursor-pointer"
                          tabIndex={0}
                          role="button"
                          aria-label={`${item.name} (${item.city})`}
                          onClick={() => selectById(item.id)}
                          onMouseEnter={() => selectById(item.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              selectById(item.id);
                            }
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>

                <div
                  aria-live="polite"
                  className="mt-4 pt-3.5 border-t border-[#14181A]/10 text-[15px]"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#14181A]">
                      {activeCampus.name}
                    </span>
                    <span className="text-[13px] text-[#4A524E]">
                      {activeCampus.city}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#4A524E]">
                    {activeCampus.address}
                  </p>
                  {activeCampus.phone ? (
                    <p className="mt-1 text-[13px] tabular-nums font-medium text-[#00743A]">
                      {activeCampus.phone}
                    </p>
                  ) : (
                    <p className="mt-1 text-[13px] text-[#4A524E]">
                      {activeCampus.statusNote}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HeritageSection
        sectionId="campus-histoire"
        reducedMotion={reducedMotion}
      />

      {/* BANDEAU 3 — Vie étudiante et formats courts TikTok */}
      <section aria-labelledby="campus-life-heading" className="bg-white py-20 px-[4.4%]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-[#14181A]/12">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                Vie étudiante
              </p>
              <h2
                id="campus-life-heading"
                className="mt-2 font-display text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A]"
              >
                L’énergie des campus en images.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px]">
              {voicesContent.tiktokLinks.slice(0, 3).map((tLink) => (
                <a
                  key={tLink.href}
                  href={tLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#00743A] hover:text-[#00552B] underline-offset-4 hover:underline py-1 focus-ring-light"
                >
                  <span>{tLink.label}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {voicesContent.reels.map((reel) => {
              const isPlaying = Boolean(loadedReelIds[reel.id]);
              return (
                <figure key={reel.id} className="group">
                  <div className="relative aspect-[9/14] w-full overflow-hidden rounded-sm bg-[#0B2A1C] border border-[#14181A]/12">
                    {isPlaying ? (
                      <>
                        <iframe
                          title={reel.title}
                          src={`https://www.youtube-nocookie.com/embed/${reel.youtubeId}?autoplay=1&rel=0`}
                          className="w-full h-full border-0"
                          allow="autoplay; encrypted-media; picture-in-picture"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setLoadedReelIds((prev) => ({ ...prev, [reel.id]: false }))
                          }
                          aria-label={`${voicesContent.closePlayerLabel} : ${reel.title}`}
                          className="absolute top-2.5 right-2.5 z-10 inline-flex items-center justify-center w-9 h-9 rounded-sm bg-[#0B2A1C]/90 text-[#F6F3EC] border border-[#F6F3EC]/25 hover:bg-[#B5121B] cursor-pointer focus-ring-dark"
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </>
                    ) : (
                      <>
                        <img
                          src={reel.posterSrc}
                          alt={reel.altText}
                          width={600}
                          height={960}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(180deg, rgba(11,42,28,0.18) 0%, rgba(11,42,28,0) 40%, rgba(11,42,28,0.92) 100%)',
                          }}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setLoadedReelIds((prev) => ({ ...prev, [reel.id]: true }))
                          }
                          aria-label={`${voicesContent.playLabel} : ${reel.title}`}
                          className="btn-hecm absolute inset-0 w-full h-full flex flex-col justify-end p-4 text-left cursor-pointer focus-ring-dark"
                        >
                          <span className="inline-flex items-center gap-2 self-start bg-[#F6F3EC] text-[#14181A] font-semibold text-[13px] px-3 py-1.5 min-h-[38px] rounded-sm shadow-md">
                            <Play
                              className="w-3.5 h-3.5 fill-[#B5121B] text-[#B5121B]"
                              aria-hidden="true"
                            />
                            <span>{voicesContent.playLabel}</span>
                          </span>
                          <span className="mt-2.5 font-medium text-[16px] leading-[1.2] text-[#F6F3EC]">
                            {reel.title}
                          </span>
                          <span className="mt-1 text-[13px] text-[#F6F3EC]/85">
                            {reel.campus}
                          </span>
                        </button>
                      </>
                    )}
                  </div>
                </figure>
              );
            })}
          </div>
          <p className="mt-6 text-[15px] text-[#4A524E]">
            {voicesContent.privacyNote}
          </p>
        </div>
      </section>
    </div>
  );
};
