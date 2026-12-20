import React, { useEffect, useRef, useState } from 'react';
import { SiteContent } from '../i18n/content';

interface HeroProps {
  content: SiteContent['hero'];
  onOpenEnrol: () => void;
  reducedMotion: boolean;
}

const HERO_IMAGE_SRC = '/src/assets/images/hero_hecm_campus_1797643730018.jpg';

/**
 * Section 2: Hero (Seuil)
 * Cinematic documentary photography of HECM students framed on the right two-thirds
 * with deep Vert Nuit (#0B2A1C) architectural shadow space on the left third,
 * measured directional scrim for high contrast, 0.3x scroll parallax, and 4-column KPI strip.
 */
export const Hero: React.FC<HeroProps> = ({ content, onOpenEnrol, reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [textFade, setTextFade] = useState(1);
  const [photoFailed, setPhotoFailed] = useState(false);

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
      const passed = Math.max(0, -rect.top);
      const ratio = Math.min(1, passed / total);
      // 0.3x single-depth scroll parallax
      setParallaxY(ratio * 7);
      const fadeRatio = Math.min(1, ratio / 0.45);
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

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative pt-[88px] bg-[#0B2A1C] text-[#F6F3EC] overflow-x-clip"
    >
      {/* Mobile-only clean unobstructed photo stage (keeps faces clear of headline text) */}
      <div className="lg:hidden relative aspect-[16/10] w-full overflow-hidden bg-[#0B2A1C]">
        {photoFailed ? (
          <div
            role="img"
            aria-label={content.graphicAlt}
            className="w-full h-full bg-gradient-to-br from-[#0B2A1C] via-[#00552B] to-[#0B2A1C]"
          />
        ) : (
          <img
            src={HERO_IMAGE_SRC}
            alt={content.graphicAlt}
            width={1920}
            height={1080}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setPhotoFailed(true)}
            className="w-full h-full object-cover object-[72%_20%]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 42, 28, 0.25) 0%, rgba(11, 42, 28, 0) 35%, rgba(11, 42, 28, 0.65) 85%, #0B2A1C 100%)',
          }}
        />
      </div>

      {/* Desktop full-bleed cinema stage + unified headline container */}
      <div className="relative lg:min-h-[620px] flex items-center overflow-hidden">
        {/* Desktop Layer -1/0: Full-bleed documentary campus photograph with 0.3x parallax */}
        <div
          className="hidden lg:block absolute inset-0 animate-hero-photo pointer-events-none"
          style={{
            transform: reducedMotion ? 'none' : `translate3d(0, ${parallaxY}%, 0) scale(1.04)`,
            willChange: reducedMotion ? 'auto' : 'transform',
          }}
        >
          {photoFailed ? (
            <div
              role="img"
              aria-label={content.graphicAlt}
              className="w-full h-full bg-gradient-to-br from-[#0B2A1C] via-[#00552B] to-[#0B2A1C]"
            />
          ) : (
            <img
              src={HERO_IMAGE_SRC}
              alt={content.graphicAlt}
              width={1920}
              height={1080}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setPhotoFailed(true)}
              className="w-full h-full object-cover object-[74%_26%]"
            />
          )}
        </div>

        {/* Desktop directional contrast scrims */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #0B2A1C 0%, rgba(11, 42, 28, 0.94) 36%, rgba(11, 42, 28, 0.58) 54%, rgba(11, 42, 28, 0.14) 72%, rgba(11, 42, 28, 0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 42, 28, 0.48) 0%, rgba(11, 42, 28, 0) 22%, rgba(11, 42, 28, 0) 78%, rgba(11, 42, 28, 0.42) 100%)',
          }}
        />

        {/* Calm-left editorial typography */}
        <div
          className="relative z-10 w-full px-[4.4%] pt-5 pb-12 lg:py-20"
          style={{
            opacity: reducedMotion ? 1 : textFade,
          }}
        >
          <div className="max-w-[620px]">
            <p
              className="text-[14px] font-medium tracking-[0.08em] uppercase text-[#F6F3EC]/85 mb-4 animate-hero-fade"
              style={{ animationDelay: '100ms' }}
            >
              <span translate="no">HECM</span>
              {content.kicker.replace('HECM', '')}
            </p>

            <h1
              id="hero-heading"
              className="font-display text-[#F6F3EC] text-[clamp(2.55rem,4.5vw,4.35rem)] leading-[1.06] tracking-[-0.015em] [text-wrap:balance] drop-shadow-[0_2px_12px_rgba(11,42,28,0.45)]"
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
              className="mt-5 text-[18px] leading-[1.6] text-[#F6F3EC]/92 max-w-[48ch] animate-hero-fade"
              style={{ animationDelay: '500ms' }}
            >
              {content.subtitle}
            </p>

            <div
              className="mt-8 flex flex-wrap items-center gap-4 animate-hero-cta"
              style={{ animationDelay: '650ms' }}
            >
              <button
                type="button"
                onClick={onOpenEnrol}
                className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[16px] px-7 py-3.5 min-h-[48px] rounded whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-ring-dark"
              >
                {content.primaryCta}
              </button>

              <a
                href="#formations"
                className="btn-hecm inline-flex items-center justify-center bg-[#0B2A1C]/45 hover:bg-[#0B2A1C]/70 border border-[#F6F3EC]/45 text-[#F6F3EC] font-medium text-[16px] px-6 py-3.5 min-h-[48px] rounded whitespace-nowrap shrink-0 focus-ring-dark"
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
