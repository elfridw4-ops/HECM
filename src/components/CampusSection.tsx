import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteContent } from '../i18n/content';
import { useRevealOnce } from '../hooks/useRevealOnce';
import {
  BENIN_DEPARTMENT_PATHS,
  BENIN_LAGOON_PATHS,
  BENIN_OUTLINE_PATH,
} from '../utils/beninMapPaths';

interface CampusSectionProps {
  content: SiteContent['campus'];
  onNavigate?: (url: string) => void;
  reducedMotion: boolean;
}

export const CampusSection: React.FC<CampusSectionProps> = ({
  content,
  onNavigate,
  reducedMotion,
}) => {
  const { ref, visible } = useRevealOnce<HTMLElement>(reducedMotion);
  const [activeId, setActiveId] = useState<string>(content.items[0]?.id ?? 'jericho');
  const [pulseId, setPulseId] = useState<string | null>(null);

  const handleActivate = (id: string) => {
    setActiveId(id);
    setPulseId(null);
    // Restart one-shot pulse on next frame
    requestAnimationFrame(() => setPulseId(id));
  };

  const activeCampus =
    content.items.find((c) => c.id === activeId) ?? content.items[0];

  // Render active campus pin last so its halo sits above nearby Cotonou pins
  const orderedPins = [
    ...content.items.filter((c) => c.id !== activeId),
    ...content.items.filter((c) => c.id === activeId),
  ];

  return (
    <section
      id="campus"
      ref={ref}
      aria-labelledby="campus-heading"
      className="bg-[#F6F3EC] text-[#14181A] py-20 px-[4.4%] border-b border-[#14181A]/10"
    >
      <div className="max-w-[1320px] mx-auto">
        <div
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 reveal-item ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-[680px]">
            <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
              {content.kicker}
            </p>
            <h2
              id="campus-heading"
              className="mt-2 font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]"
            >
              {content.title}
            </h2>
          </div>

          <a
            href="/campus"
            onClick={(e) => {
              if (
                !onNavigate ||
                e.metaKey ||
                e.ctrlKey ||
                e.shiftKey ||
                e.altKey ||
                e.button !== 0
              ) {
                return;
              }
              e.preventDefault();
              onNavigate('/campus');
            }}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] py-2 min-h-[44px] whitespace-nowrap focus-ring-light"
          >
            <span>Explorer les 10 campus</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Map + selected campus photo column: first on mobile, right on desktop */}
          <div className="order-1 lg:order-2 flex flex-col items-center">
            <div className="w-full max-w-[460px] bg-white border border-[#14181A]/12 rounded-sm overflow-hidden flex flex-col">
              {/* Clean architectural campus photo banner */}
              {activeCampus.imageSrc && (
                <div className="aspect-[16/10] w-full bg-[#0B2A1C] border-b border-[#14181A]/10 overflow-hidden">
                  <img
                    key={activeCampus.id}
                    src={activeCampus.imageSrc}
                    alt={`Façade du ${activeCampus.name} (${activeCampus.city})`}
                    width={690}
                    height={442}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              )}

              <div className="p-4 sm:p-5 flex flex-col justify-between">
                <svg
                  viewBox="48 12 304 490"
                  className="w-full h-auto max-h-[40vh] lg:max-h-[360px]"
                  role="img"
                  aria-label={content.mapAriaLabel}
                >
                  <defs>
                    <clipPath id="benin-country-clip">
                      <path d={BENIN_OUTLINE_PATH} />
                    </clipPath>
                  </defs>

                  {/* Subtle cartographic coordinate grid */}
                  <g stroke="#14181A" strokeOpacity="0.055" strokeWidth="1">
                    <line x1="115" y1="12" x2="115" y2="500" />
                    <line x1="200" y1="12" x2="200" y2="500" />
                    <line x1="285" y1="12" x2="285" y2="500" />
                    <line x1="48" y1="120" x2="352" y2="120" />
                    <line x1="48" y1="245" x2="352" y2="245" />
                    <line x1="48" y1="370" x2="352" y2="370" />
                  </g>

                  {/* Country base fill */}
                  <path
                    d={BENIN_OUTLINE_PATH}
                    fill="#0B2A1C"
                    fillOpacity="0.065"
                  />

                  {/* 12 Departments internal borders clipped inside Benin */}
                  <g clipPath="url(#benin-country-clip)">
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

                  {/* Crisp outer border of Benin */}
                  <path
                    d={BENIN_OUTLINE_PATH}
                    fill="none"
                    stroke="#0B2A1C"
                    strokeOpacity="0.62"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />

                  {/* Geographic city reference labels with crisp halo */}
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
                    <text x="144" y="427" textAnchor="end">Aplahoué</text>
                    <text x="234" y="456">Porto-Novo</text>
                    <text x="206" y="481" textAnchor="middle">Cotonou</text>
                  </g>

                  {/* Coastal label */}
                  <text
                    x="200"
                    y="497"
                    textAnchor="middle"
                    fill="#4A524E"
                    fillOpacity="0.82"
                    fontFamily="'IBM Plex Sans', sans-serif"
                    fontSize="9.5"
                    letterSpacing="2"
                  >
                    GOLFE DU BÉNIN
                  </text>

                  {/* Campus Markers */}
                  {orderedPins.map((item) => {
                    const idx = content.items.findIndex((c) => c.id === item.id);
                    const isActive = item.id === activeId;
                    const isPulsing = item.id === pulseId && !reducedMotion;
                    return (
                      <g
                        key={item.id}
                        style={{
                          opacity: visible ? 1 : 0,
                          transform: visible ? 'scale(1)' : 'scale(0.9)',
                          transformBox: 'fill-box',
                          transformOrigin: 'center',
                          transitionProperty: 'opacity, transform',
                          transitionDuration: '300ms',
                          transitionDelay: `${idx * 40}ms`,
                          transitionTimingFunction: 'var(--ease-sceau)',
                        }}
                      >
                        <g className={isPulsing ? 'animate-pin-pulse' : ''}>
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
                            onMouseEnter={() => handleActivate(item.id)}
                            onFocus={() => handleActivate(item.id)}
                            onClick={() => handleActivate(item.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleActivate(item.id);
                              }
                            }}
                          />
                        </g>
                      </g>
                    );
                  })}
                </svg>

                {/* Selected campus live summary inside map footer */}
                <div
                  aria-live="polite"
                  className="mt-3 pt-3 border-t border-[#14181A]/10 flex flex-col gap-1 text-[14px]"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-[#14181A]">
                      {activeCampus.name}
                    </span>
                    <span className="text-[#4A524E]">{activeCampus.city}</span>
                  </div>
                  <p className="text-[13px] text-[#4A524E]">
                    {activeCampus.address}
                  </p>
                  {activeCampus.phone && (
                    <p className="text-[13px] tabular-nums">
                      <a
                        href={activeCampus.phoneHref}
                        className="text-[#00743A] hover:text-[#00552B] font-medium underline-offset-4 hover:underline focus-ring-light"
                      >
                        {activeCampus.phone}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Register list column: compact 2-column interactive grid pointing to /campus for full directory */}
          <div className="order-2 lg:order-1">
            <h3 className="sr-only">{content.registerHeading}</h3>
            <p className="text-[16px] leading-[1.6] text-[#4A524E] max-w-[46ch] mb-6">
              Sélectionnez une implantation pour localiser sa façade et ses coordonnées sur la carte, ou explorez le carrousel complet et la vie étudiante.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {content.items.map((item, idx) => {
                const isActive = item.id === activeId;
                const displayIndex = String(idx + 1).padStart(2, '0');
                return (
                  <li
                    key={item.id}
                    style={{
                      opacity: visible ? 1 : 0,
                      transitionProperty: 'opacity',
                      transitionDuration: '300ms',
                      transitionDelay: `${idx * 25}ms`,
                      transitionTimingFunction: 'var(--ease-sceau)',
                    }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => handleActivate(item.id)}
                      onFocus={() => handleActivate(item.id)}
                      onClick={() => handleActivate(item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`w-full text-left px-3.5 py-3 min-h-[54px] rounded-sm border flex items-baseline justify-between gap-2 cursor-pointer focus-ring-light transition-colors ${
                        isActive
                          ? 'bg-white border-[#00743A] shadow-[0_4px_14px_rgba(11,42,28,0.06)]'
                          : 'bg-white/60 border-[#14181A]/12 hover:bg-white hover:border-[#14181A]/30'
                      }`}
                    >
                      <span className="text-[15px] font-semibold text-[#14181A] flex items-baseline gap-2 truncate">
                        <span
                          className={`text-[12px] font-semibold tabular-nums shrink-0 ${
                            isActive ? 'text-[#B5121B]' : 'text-[#00743A]'
                          }`}
                        >
                          {displayIndex}
                        </span>
                        <span className="truncate">{item.name.replace('Campus ', '')}</span>
                      </span>
                      {item.city.replace(' (Siège)', '') !==
                        item.name.replace('Campus ', '') && (
                        <span className="text-[12px] text-[#4A524E] shrink-0">
                          {item.city.replace(' (Siège)', '')}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href="/campus"
                onClick={(e) => {
                  if (
                    !onNavigate ||
                    e.metaKey ||
                    e.ctrlKey ||
                    e.shiftKey ||
                    e.altKey ||
                    e.button !== 0
                  ) {
                    return;
                  }
                  e.preventDefault();
                  onNavigate('/campus');
                }}
                className="btn-hecm inline-flex items-center gap-2 bg-[#0B2A1C] hover:bg-[#00552B] text-[#F6F3EC] font-medium text-[15px] px-5 py-3 min-h-[46px] rounded focus-ring-light"
              >
                <span>Découvrir les 10 campus en images</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-5 text-[14px] leading-[1.55] text-[#4A524E]">
              {content.adminNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
