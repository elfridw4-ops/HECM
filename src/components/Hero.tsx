import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Play } from 'lucide-react';
import { SiteContent } from '../i18n/content';

interface HeroProps {
  content: SiteContent['hero'];
  onOpenEnrol: () => void;
  onOpenCampusTour: () => void;
  onNavigate?: (url: string) => void;
  reducedMotion: boolean;
}

const REAL_HERO_CAMPUS = {
  src: '/assets/campus/abomey-calavi.jpg',
  alt: 'Façade réelle du campus HECM d’Abomey-Calavi (Gbodjè, Bénin), entourée de végétation tropicale sous le ciel Vert Nuit de l’École Leader.',
};

/**
 * Section Hero : composition architecturale équilibrée pour mobile, portable (1280×720) et grand écran
 * - Photo réelle recadrée du campus HECM d’Abomey-Calavi (sans logos ni texte incrusté en bordure)
 * - Scène asymétrique sur ordinateur : façade dégagée à droite, lisibilité éditoriale maximale à gauche
 * - Bandeau KPI intégré visible dès l’arrivée sans coupure en bas d’écran
 */
export const Hero: React.FC<HeroProps> = ({
  content,
  onOpenEnrol,
  onOpenCampusTour,
  onNavigate,
  reducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setParallaxY(0);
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
      setParallaxY(ratio * 4);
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

  const handleFormationsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
    onNavigate('/formations');
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative bg-[#0B2A1C] text-[#F6F3EC] overflow-x-clip"
    >
      {/* Mobile architectural campus band below 88px fixed header */}
      <div className="lg:hidden pt-[88px] bg-[#0B2A1C]">
        <div className="relative aspect-[16/10] max-h-[270px] w-full overflow-hidden bg-[#0B2A1C]">
          {imageFailed ? (
            <div
              role="img"
              aria-label={REAL_HERO_CAMPUS.alt}
              className="w-full h-full bg-gradient-to-br from-[#0B2A1C] via-[#00552B] to-[#0B2A1C]"
            />
          ) : (
            <img
              src={REAL_HERO_CAMPUS.src}
              alt={REAL_HERO_CAMPUS.alt}
              width={690}
              height={442}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover object-[50%_28%]"
            />
          )}

          {/* Soft atmospheric emerald blend top & bottom (keeps rooftop HECM sign unobstructed) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, #0B2A1C 0%, rgba(11, 42, 28, 0.28) 18%, rgba(11, 42, 28, 0.04) 55%, rgba(11, 42, 28, 0.65) 86%, #0B2A1C 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(11, 42, 28, 0.45) 0%, rgba(11, 42, 28, 0) 14%, rgba(11, 42, 28, 0) 86%, rgba(11, 42, 28, 0.45) 100%)',
            }}
          />
        </div>
      </div>

      {/* Main Hero Canvas: Asymmetric architectural stage on desktop, clean editorial stack on mobile */}
      <div className="relative lg:min-h-[clamp(500px,calc(100svh-104px),640px)] flex flex-col justify-end overflow-hidden">
        {/* Desktop Layer 0: Real Abomey-Calavi building framed right-of-center beneath open dark emerald sky */}
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none animate-hero-fade"
          style={{ animationDelay: '40ms' }}
        >
          <div
            className="absolute inset-y-0 right-0 w-[68%] xl:w-[64%] overflow-hidden"
            style={{
              transform: reducedMotion
                ? 'none'
                : `translate3d(0, ${parallaxY}%, 0)`,
              willChange: reducedMotion ? 'auto' : 'transform',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.68) 18%, rgba(0,0,0,1) 36%, rgba(0,0,0,1) 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.68) 18%, rgba(0,0,0,1) 36%, rgba(0,0,0,1) 100%)',
            }}
          >
            {imageFailed ? (
              <div
                role="img"
                aria-label={REAL_HERO_CAMPUS.alt}
                className="w-full h-full bg-gradient-to-br from-[#0B2A1C] via-[#00552B] to-[#0B2A1C]"
              />
            ) : (
              <div
                className="w-full h-full pt-[92px]"
                style={{
                  maskImage:
                    'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.8) 16%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 100%)',
                  WebkitMaskImage:
                    'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.8) 16%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 100%)',
                }}
              >
                <img
                  src={REAL_HERO_CAMPUS.src}
                  alt={REAL_HERO_CAMPUS.alt}
                  width={690}
                  height={442}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-[50%_22%]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Desktop Layer 1: Atmospheric sky, left-edge gradient & bottom baseline scrim for guaranteed text legibility */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #0B2A1C 0%, rgba(11, 42, 28, 0.94) 28%, rgba(11, 42, 28, 0.52) 52%, rgba(11, 42, 28, 0.08) 78%, rgba(11, 42, 28, 0.45) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 42, 28, 0.88) 0%, rgba(11, 42, 28, 0.25) 24%, rgba(11, 42, 28, 0) 56%, rgba(11, 42, 28, 0.72) 86%, #0B2A1C 100%)',
          }}
        />

        {/* Foreground Content Row: Left headline & CTAs + Right Campus Tour trigger */}
        <div className="relative z-10 w-full px-[4.4%] pt-3 pb-7 lg:pt-28 xl:pt-36 lg:pb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-8">
          <div className="max-w-[590px]">
            <p
              className="inline-flex items-center gap-2 text-[13px] lg:text-[14px] font-medium tracking-[0.06em] uppercase text-[#F6F3EC]/92 mb-2.5 animate-hero-fade"
              style={{ animationDelay: '100ms' }}
            >
              <GraduationCap
                className="w-4 h-4 text-[#00A54F] shrink-0"
                aria-hidden="true"
              />
              <span>
                <span translate="no">HECM</span>
                {content.kicker.replace('HECM', '')}
              </span>
            </p>

            <h1
              id="hero-heading"
              className="font-display text-[#F6F3EC] text-[clamp(2.2rem,4.2vw,4.05rem)] leading-[1.06] tracking-[-0.015em] [text-wrap:balance] drop-shadow-[0_2px_14px_rgba(11,42,28,0.55)]"
            >
              {content.titleLines.map((line, idx) => (
                <span
                  key={line}
                  className={`block animate-hero-line ${idx === 1 ? 'italic' : ''}`}
                  style={{ animationDelay: `${150 + idx * 120}ms` }}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p
              className="mt-3 lg:mt-4 text-[16px] lg:text-[18px] leading-[1.52] lg:leading-[1.58] text-[#F6F3EC]/92 max-w-[46ch] animate-hero-fade"
              style={{ animationDelay: '450ms' }}
            >
              {content.subtitle}
            </p>

            <div
              className="mt-5 lg:mt-6 flex flex-wrap items-center gap-3.5 animate-hero-cta"
              style={{ animationDelay: '580ms' }}
            >
              <button
                type="button"
                onClick={onOpenEnrol}
                className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[16px] px-7 py-3 min-h-[48px] rounded whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-ring-dark"
              >
                {content.primaryCta}
              </button>

              <a
                href="/formations"
                onClick={handleFormationsClick}
                className="btn-hecm inline-flex items-center justify-center bg-[#0B2A1C]/72 hover:bg-[#0B2A1C]/92 border border-[#F6F3EC]/50 text-[#F6F3EC] font-medium text-[16px] px-6 py-3 min-h-[48px] rounded whitespace-nowrap shrink-0 focus-ring-dark"
              >
                {content.secondaryCta}
              </a>
            </div>
          </div>

          {/* Bottom-right Campus Tour play action */}
          <div
            className="flex lg:flex-col lg:items-end justify-start animate-hero-fade"
            style={{ animationDelay: '640ms' }}
          >
            <button
              type="button"
              onClick={onOpenCampusTour}
              aria-label="Visite du campus HECM en vidéo"
              className="group btn-hecm inline-flex lg:flex-col items-center lg:items-center gap-3.5 lg:gap-2 text-left lg:text-center cursor-pointer rounded-sm px-2.5 py-2 -m-2 bg-[#0B2A1C]/55 lg:bg-[#0B2A1C]/72 border border-[#F6F3EC]/18 lg:px-4 lg:py-3 focus-ring-dark"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0B2A1C]/85 border border-[#F6F3EC]/70 text-[#F6F3EC] group-hover:bg-[#B5121B] group-hover:border-[#B5121B] shadow-lg">
                <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span className="flex flex-col lg:items-center">
                <span className="text-[15px] font-semibold text-[#F6F3EC] leading-tight">
                  Visite du campus
                </span>
                <span className="text-[12px] text-[#F6F3EC]/82 mt-0.5">
                  Découvrir l’école en vidéo
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-width 4-column institutional KPI strip (visible within initial laptop fold) */}
      <div className="relative z-10 bg-[#0B2A1C] border-t border-[#F6F3EC]/16">
        <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#F6F3EC]/14">
          {content.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-[4.4%] lg:px-8 py-4 lg:py-5 flex flex-col justify-center min-h-[90px] lg:h-[104px] animate-hero-fade ${
                idx % 2 === 1 ? 'border-l border-[#F6F3EC]/14 lg:border-l-0' : ''
              }`}
              style={{ animationDelay: `${740 + idx * 60}ms` }}
            >
              <dt className="order-2 mt-1 text-[13px] lg:text-[14px] leading-snug text-[#F6F3EC]/82">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-[30px] lg:text-[36px] leading-none text-[#F6F3EC] tabular-nums tracking-[-0.015em]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
