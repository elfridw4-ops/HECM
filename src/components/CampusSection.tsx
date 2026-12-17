import React, { useState } from 'react';
import { SiteContent } from '../i18n/content';
import { useRevealOnce } from '../hooks/useRevealOnce';
import {
  BENIN_DEPARTMENT_PATHS,
  BENIN_LAGOON_PATHS,
  BENIN_OUTLINE_PATH,
} from '../utils/beninMapPaths';

interface CampusSectionProps {
  content: SiteContent['campus'];
  reducedMotion: boolean;
}

export const CampusSection: React.FC<CampusSectionProps> = ({
  content,
  reducedMotion,
}) => {
  const { ref, visible } = useRevealOnce<HTMLElement>(reducedMotion);
  const [activeId, setActiveId] = useState<string>(content.items[1]?.id ?? 'cadjehoun');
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
      className="bg-[#F6F3EC] text-[#14181A] py-24 px-[4.4%] border-b border-[#14181A]/10"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className={`max-w-[680px] reveal-item ${visible ? 'is-visible' : ''}`}>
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

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          {/* Map column: first on mobile (max 60vh), right on desktop */}
          <div className="order-1 lg:order-2 flex flex-col items-center">
            <div className="w-full max-w-[420px] max-h-[60vh] lg:max-h-none aspect-[4/5] bg-white border border-[#14181A]/12 rounded-sm p-5 sm:p-6 flex flex-col justify-between">
              <svg
                viewBox="55 12 290 488"
                className="w-full h-full max-h-[46vh] lg:max-h-none"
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
                  <line x1="55" y1="120" x2="345" y2="120" />
                  <line x1="55" y1="245" x2="345" y2="245" />
                  <line x1="55" y1="370" x2="345" y2="370" />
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
                  fillOpacity="0.78"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  fontFamily="'IBM Plex Sans', sans-serif"
                  fontSize="10.5"
                  fontWeight="500"
                >
                  <text x="234" y="250">Parakou</text>
                  <text x="172" y="407" textAnchor="end">Bohicon</text>
                  <text x="142" y="451" textAnchor="end">Lokossa</text>
                  <text x="240" y="457">Porto-Novo</text>
                  <text x="206" y="481" textAnchor="middle">Cotonou</text>
                </g>

                {/* Coastal label */}
                <text
                  x="200"
                  y="496"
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
                        transitionDelay: `${idx * 60}ms`,
                        transitionTimingFunction: 'var(--ease-sceau)',
                      }}
                    >
                      <g className={isPulsing ? 'animate-pin-pulse' : ''}>
                        <circle
                          cx={item.svgX}
                          cy={item.svgY}
                          r={isActive ? 12 : 8}
                          fill={isActive ? '#B5121B' : '#00743A'}
                          fillOpacity={isActive ? 0.2 : 0.14}
                          pointerEvents="none"
                        />
                        <circle
                          cx={item.svgX}
                          cy={item.svgY}
                          r={isActive ? 5.8 : 4.2}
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
                className="mt-3 pt-3 border-t border-[#14181A]/10 flex items-baseline justify-between gap-3 text-[14px]"
              >
                <span className="font-semibold text-[#14181A]">
                  {activeCampus.name}
                </span>
                <span className="text-[#4A524E]">{activeCampus.city}</span>
              </div>
            </div>
          </div>

          {/* Register list column: second on mobile, left on desktop */}
          <div className="order-2 lg:order-1">
            <h3 className="sr-only">{content.registerHeading}</h3>
            <ul className="divide-y divide-[#14181A]/12 border-t border-b border-[#14181A]/12">
              {content.items.map((item, idx) => {
                const isActive = item.id === activeId;
                return (
                  <li
                    key={item.id}
                    style={{
                      opacity: visible ? 1 : 0,
                      transitionProperty: 'opacity',
                      transitionDuration: '300ms',
                      transitionDelay: `${idx * 40}ms`,
                      transitionTimingFunction: 'var(--ease-sceau)',
                    }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => handleActivate(item.id)}
                      onFocus={() => handleActivate(item.id)}
                      onClick={() => handleActivate(item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`w-full text-left py-4 px-3 -mx-3 rounded-sm grid grid-cols-1 sm:grid-cols-[auto_1fr] sm:items-baseline gap-x-4 gap-y-1 cursor-pointer focus-ring-light ${
                        isActive ? 'bg-white/85' : 'hover:bg-white/50'
                      }`}
                      style={{
                        transitionProperty: 'background-color',
                        transitionDuration: '180ms',
                      }}
                    >
                      <span className="text-[16px] font-semibold text-[#14181A] flex items-baseline gap-2 whitespace-nowrap">
                        <span
                          className={`text-[13px] font-semibold tabular-nums ${
                            isActive ? 'text-[#B5121B]' : 'text-[#00743A]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span>{item.name}</span>
                        {item.city !== item.name.replace('Campus ', '') && (
                          <span className="text-[#4A524E] font-normal">
                            · {item.city}
                          </span>
                        )}
                      </span>
                      <span className="text-[14px] text-[#4A524E] sm:text-right">
                        {item.address}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 text-[14px] leading-[1.55] text-[#4A524E]">
              {content.adminNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
