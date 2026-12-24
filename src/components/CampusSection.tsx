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
    requestAnimationFrame(() => setPulseId(id));
  };

  const activeCampus =
    content.items.find((c) => c.id === activeId) ?? content.items[0];

  const orderedPins = [
    ...content.items.filter((c) => c.id !== activeId),
    ...content.items.filter((c) => c.id === activeId),
  ];

  return (
    <section
      id="campus"
      ref={ref}
      aria-labelledby="campus-heading"
      className="bg-[#F6F3EC] text-[#14181A] py-16 lg:py-20 px-[4.4%] border-b border-[#14181A]/10"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Colonne gauche : aperçu synthétique de la couverture nationale et lien vers /campus */}
        <div
          className={`lg:col-span-7 reveal-item ${visible ? 'is-visible' : ''}`}
        >
          <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
            {content.kicker}
          </p>
          <h2
            id="campus-heading"
            className="mt-2 font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]"
          >
            {content.title}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#4A524E] max-w-[54ch]">
            De Cotonou à Kandi, les mêmes programmes et la même exigence LMD sur 10 implantations réparties dans 9 villes du Bénin. Touchez un repère sur la carte pour voir les coordonnées du campus.
          </p>

          <dl className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-b border-[#14181A]/12 py-5 text-[15px]">
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00743A]">
                Sud &amp; Siège
              </dt>
              <dd className="mt-1.5 text-[#14181A] leading-[1.5]">
                Cotonou (Jéricho, Akpakpa), Abomey-Calavi, Atrokpocodji, Porto-Novo
              </dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00743A]">
                Centre
              </dt>
              <dd className="mt-1.5 text-[#14181A] leading-[1.5]">
                Bohicon, Azovè (Aplahoué)
              </dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00743A]">
                Nord Bénin
              </dt>
              <dd className="mt-1.5 text-[#14181A] leading-[1.5]">
                Parakou, Natitingou, Kandi
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-4">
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
              <span>Explorer les 10 campus en images</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-5 text-[14px] leading-[1.55] text-[#4A524E] max-w-[58ch]">
            {content.adminNote}
          </p>
        </div>

        {/* Colonne droite : carte SVG interactive compacte du Bénin et résumé du repère actif */}
        <div
          className={`lg:col-span-5 flex flex-col items-center reveal-item ${
            visible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: visible ? '80ms' : '0ms' }}
        >
          <div className="w-full max-w-[420px] bg-white border border-[#14181A]/12 rounded-sm p-4 sm:p-5 flex flex-col justify-between">
            <svg
              viewBox="48 12 304 490"
              className="w-full h-auto max-h-[38vh] lg:max-h-[340px]"
              role="img"
              aria-label={content.mapAriaLabel}
            >
              <defs>
                <clipPath id="benin-country-clip">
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

            {activeCampus && (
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
                <p className="text-[13px] text-[#4A524E]">{activeCampus.address}</p>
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
