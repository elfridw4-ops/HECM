import React, { useEffect, useRef, useState } from 'react';
import { SiteContent } from '../i18n/content';

interface HeroProps {
  content: SiteContent['hero'];
  onOpenEnrol: () => void;
  reducedMotion: boolean;
}

/**
 * Section 2: Hero (Seuil)
 * Uses the spec's prescribed fallback composition when no real student photograph is supplied:
 * Vert Nuit (#0B2A1C) backdrop with the 36-ellipse Passport rosette motif generated in code,
 * single-depth 0.3x scroll parallax on the graphic, gradient scrim, 3-beat H1 entrance, and 4-column KPI strip.
 */
export const Hero: React.FC<HeroProps> = ({ content, onOpenEnrol, reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [textFade, setTextFade] = useState(1);

  useEffect(() => {
    if (reducedMotion) {
      setParallaxY(0);
      setTextFade(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      // Progress from 0 at top of page to 1 when hero bottom passes top
      const passed = Math.max(0, -rect.top);
      const ratio = Math.min(1, passed / total);
      // 0.3x single-depth parallax (Y 0 -> 8% of hero height)
      setParallaxY(ratio * 8);
      // Text fade out on 0% -> 40% scroll
      const fadeRatio = Math.min(1, ratio / 0.4);
      setTextFade(1 - fadeRatio);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const rosetteIndices = Array.from({ length: 36 }, (_, i) => i);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative pt-[88px] bg-[#0B2A1C] text-[#F6F3EC] overflow-x-clip"
    >
      {/* Upper hero stage: min 560px mobile, 720px desktop (minus 128px stats bar = 592px stage or full 720px block) */}
      <div className="relative min-h-[460px] lg:min-h-[592px] flex items-end lg:items-center overflow-hidden">
        {/* Layer -1/0: Vert Nuit architectural rosette backdrop (generated in code, no AI image prompt) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-hero-photo pointer-events-none"
          style={{
            transform: reducedMotion ? 'none' : `translate3d(0, ${parallaxY}%, 0)`,
            willChange: reducedMotion ? 'auto' : 'transform',
          }}
        >
          <svg
            viewBox="0 0 1440 720"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            role="img"
            aria-label={content.graphicAlt}
          >
            <rect width="1440" height="720" fill="#0B2A1C" />
            {/* Subtle structural latitude/meridian lines */}
            <g stroke="#F6F3EC" strokeOpacity="0.05" strokeWidth="1" fill="none">
              <ellipse cx="1030" cy="360" rx="520" ry="300" />
              <ellipse cx="1030" cy="360" rx="390" ry="225" />
              <ellipse cx="1030" cy="360" rx="260" ry="150" />
            </g>
            {/* 36-ellipse Passport rosette anchored on right 2/3 */}
            <g transform="translate(1030, 360)">
              {rosetteIndices.map((idx) => (
                <g key={idx} transform={`rotate(${idx * 10})`}>
                  <ellipse
                    cx="0"
                    cy="-135"
                    rx="46"
                    ry="130"
                    fill="none"
                    stroke={idx % 3 === 0 ? '#00A54F' : '#F6F3EC'}
                    strokeOpacity={idx % 3 === 0 ? '0.24' : '0.11'}
                    strokeWidth="1.25"
                  />
                </g>
              ))}
              {/* Central HECM geometric seal echo */}
              <ellipse
                cx="0"
                cy="0"
                rx="96"
                ry="34"
                fill="#0B2A1C"
                stroke="#00A54F"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <rect x="-56" y="24" width="112" height="14" fill="#B5121B" fillOpacity="0.6" />
            </g>
          </svg>
        </div>

        {/* Scrim gradient: horizontal on desktop, vertical on mobile */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #0B2A1C 0%, rgba(11, 42, 28, 0.86) 45%, rgba(11, 42, 28, 0) 85%)',
          }}
        />
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 42, 28, 0.32) 0%, rgba(11, 42, 28, 0.88) 52%, #0B2A1C 100%)',
          }}
        />

        {/* Layer 2: Calm-third left content */}
        <div
          className="relative z-10 w-full px-[4.4%] py-14 lg:py-20"
          style={{
            opacity: reducedMotion ? 1 : textFade,
          }}
        >
          <div className="max-w-[660px]">
            <p
              className="text-[14px] font-medium tracking-[0.08em] uppercase text-[#F6F3EC]/80 mb-5 animate-hero-fade"
              style={{ animationDelay: '100ms' }}
            >
              <span translate="no">HECM</span>
              {content.kicker.replace('HECM', '')}
            </p>

            <h1
              id="hero-heading"
              className="font-display text-[#F6F3EC] text-[clamp(2.65rem,4.6vw,4.5rem)] leading-[1.06] tracking-[-0.015em] [text-wrap:balance]"
            >
              {content.titleLines.map((line, idx) => (
                <span
                  key={line}
                  className="block animate-hero-line"
                  style={{ animationDelay: `${150 + idx * 120}ms` }}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p
              className="mt-6 text-[18px] leading-[1.6] text-[#F6F3EC]/90 max-w-[54ch] animate-hero-fade"
              style={{ animationDelay: '500ms' }}
            >
              {content.subtitle}
            </p>

            <div
              className="mt-9 flex flex-wrap items-center gap-4 animate-hero-cta"
              style={{ animationDelay: '650ms' }}
            >
              <button
                type="button"
                onClick={onOpenEnrol}
                className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[16px] px-7 py-3.5 min-h-[48px] rounded whitespace-nowrap shrink-0 cursor-pointer focus-ring-dark"
              >
                {content.primaryCta}
              </button>

              <a
                href="#formations"
                className="btn-hecm inline-flex items-center justify-center border border-[#F6F3EC]/45 text-[#F6F3EC] hover:bg-[#F6F3EC]/12 font-medium text-[16px] px-6 py-3.5 min-h-[48px] rounded whitespace-nowrap shrink-0 focus-ring-dark"
              >
                {content.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 128px full-width KPI ribbon (4 columns desktop, 2x2 mobile) */}
      <div className="relative z-10 bg-[#0B2A1C] border-t border-[#F6F3EC]/16">
        <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#F6F3EC]/14">
          {content.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-[4.4%] lg:px-8 py-5 lg:py-6 flex flex-col justify-center min-h-[100px] lg:h-[128px] animate-hero-fade ${
                idx % 2 === 1 ? 'border-l border-[#F6F3EC]/14 lg:border-l-0' : ''
              }`}
              style={{ animationDelay: `${800 + idx * 60}ms` }}
            >
              <dt className="order-2 mt-1 text-[14px] leading-snug text-[#F6F3EC]/78">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-[32px] lg:text-[38px] leading-none text-[#F6F3EC] tabular-nums tracking-[-0.015em]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
