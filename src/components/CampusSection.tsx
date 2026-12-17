import React, { useState } from 'react';
import { SiteContent } from '../i18n/content';
import { useRevealOnce } from '../hooks/useRevealOnce';

interface CampusSectionProps {
  content: SiteContent['campus'];
  reducedMotion: boolean;
}

/**
 * Simplified Benin border polygon derived from Benin geographic outline
 * (Malanville/Niger NE, Pendjari/Atakora NW, Mono/Ouémé coastal south).
 */
const BENIN_OUTLINE_PATH =
  'M 148 164 L 190 124 L 244 82 L 296 36 L 348 54 L 336 106 L 308 134 L 294 188 L 304 236 L 280 286 L 274 344 L 282 406 L 288 468 L 248 476 L 204 478 L 154 480 L 148 446 L 160 398 L 166 346 L 162 292 L 152 246 L 122 212 L 106 178 Z';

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
            <div className="w-full max-w-[460px] max-h-[60vh] lg:max-h-none aspect-square bg-white border border-[#14181A]/12 rounded-sm p-5 sm:p-7 flex flex-col justify-between">
              <svg
                viewBox="0 0 400 520"
                className="w-full h-full max-h-[46vh] lg:max-h-none"
                role="img"
                aria-label={content.mapAriaLabel}
              >
                {/* Subtle geographic coordinate grid */}
                <g stroke="#14181A" strokeOpacity="0.06" strokeWidth="1">
                  <line x1="80" y1="0" x2="80" y2="520" />
                  <line x1="200" y1="0" x2="200" y2="520" />
                  <line x1="320" y1="0" x2="320" y2="520" />
                  <line x1="0" y1="130" x2="400" y2="130" />
                  <line x1="0" y1="260" x2="400" y2="260" />
                  <line x1="0" y1="390" x2="400" y2="390" />
                </g>

                {/* Benin simplified silhouette */}
                <path
                  d={BENIN_OUTLINE_PATH}
                  fill="#0B2A1C"
                  fillOpacity="0.06"
                  stroke="#0B2A1C"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                {/* Coastal label */}
                <text
                  x="220"
                  y="504"
                  textAnchor="middle"
                  fill="#4A524E"
                  fontFamily="'IBM Plex Sans', sans-serif"
                  fontSize="11"
                  letterSpacing="2"
                >
                  GOLFE DU BÉNIN
                </text>

                {/* Campus Markers */}
                {content.items.map((item, idx) => {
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
                          r={isActive ? 13 : 9}
                          fill={isActive ? '#B5121B' : '#00743A'}
                          fillOpacity={isActive ? 0.18 : 0.12}
                        />
                        <circle
                          cx={item.svgX}
                          cy={item.svgY}
                          r={isActive ? 6.5 : 4.5}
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
