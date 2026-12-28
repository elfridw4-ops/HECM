import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { SiteContent } from '../i18n/content';
import { HolidaySparkles } from './HolidaySparkles';
import { HolidayHeroFrame } from './HolidayHeroFrame';

interface HeroProps {
  content: SiteContent['hero'];
  onOpenEnrol: () => void;
  onNavigate?: (url: string) => void;
  reducedMotion: boolean;
  holidaySparklesActive?: boolean;
}

const REAL_HERO_CAMPUS = {
  src: '/assets/campus/hero-desktop-hecm.jpg',
  alt: 'Façade moderne du campus HECM avec son architecture vitrée verte et blanche et ses palmiers.',
  width: 1680,
  height: 938,
};

const MOBILE_HERO_CAMPUS = {
  src: '/assets/campus/hero-mobile-hecm.jpg',
  alt: 'Façade principale du campus HECM surmontée de l’enseigne HECM et de son entrée à colonnade blanche.',
  width: 720,
  height: 792,
};

/**
 * Section Hero : composition architecturale équilibrée pour mobile, portable (1280×720) et grand écran
 * - Images pleine hauteur dès y=0 sous un header transparent, sans bandeau opaque supérieur
 * - Sur mobile : façade HECM complète avec enseigne dégagée sous le header et fondu maîtrisé sous le titre
 * - Sur ordinateur : façade HECM panoramique dégagée à droite, lisibilité éditoriale maximale à gauche
 */
export const Hero: React.FC<HeroProps> = ({
  content,
  onOpenEnrol,
  onNavigate,
  reducedMotion,
  holidaySparklesActive = false,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const [mobileImageFailed, setMobileImageFailed] = useState(false);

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
      {/* Toile principale du héros : bord à bord dès y=0 sous l’en-tête transparent */}
      <div className="relative min-h-[700px] sm:min-h-[720px] lg:min-h-[clamp(540px,calc(100svh-104px),660px)] flex flex-col justify-end overflow-hidden">
        {/* Couche mobile 0 : façade HECM cadrée sous l’en-tête transparent sur un ciel assorti */}
        <div
          className="lg:hidden absolute inset-0 pointer-events-none animate-hero-fade"
          style={{
            animationDelay: '40ms',
            background:
              'linear-gradient(180deg, #4B7EB8 0%, #6193C9 14%, #0B2A1C 62%, #0B2A1C 100%)',
          }}
        >
          {mobileImageFailed ? (
            <div
              role="img"
              aria-label={MOBILE_HERO_CAMPUS.alt}
              className="w-full h-full bg-gradient-to-br from-[#0B2A1C] via-[#00552B] to-[#0B2A1C]"
            />
          ) : (
            <div
              className="absolute inset-x-0 top-[86px] h-[440px] sm:h-[490px]"
              style={{
                maskImage:
                  'linear-gradient(180deg, transparent 0%, rgba(0,0,0,1) 2.5%, rgba(0,0,0,1) 100%)',
                WebkitMaskImage:
                  'linear-gradient(180deg, transparent 0%, rgba(0,0,0,1) 2.5%, rgba(0,0,0,1) 100%)',
              }}
            >
              <img
                src={MOBILE_HERO_CAMPUS.src}
                alt={MOBILE_HERO_CAMPUS.alt}
                width={MOBILE_HERO_CAMPUS.width}
                height={MOBILE_HERO_CAMPUS.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setMobileImageFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}

          {/* Voile émeraude inférieur pour la lisibilité du texte en gardant l’enseigne HECM nette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(11, 42, 28, 0.14) 0%, rgba(11, 42, 28, 0) 11%, rgba(11, 42, 28, 0) 39%, rgba(11, 42, 28, 0.62) 51%, rgba(11, 42, 28, 0.92) 62%, #0B2A1C 74%, #0B2A1C 100%)',
            }}
          />
        </div>

        {/* Couche ordinateur 0 : façade HECM panoramique bord à bord dès y=0 sous l’en-tête transparent */}
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none animate-hero-fade"
          style={{ animationDelay: '40ms' }}
        >
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              transform: reducedMotion
                ? 'none'
                : `translate3d(0, ${parallaxY}%, 0)`,
              willChange: reducedMotion ? 'auto' : 'transform',
            }}
          >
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
                width={REAL_HERO_CAMPUS.width}
                height={REAL_HERO_CAMPUS.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover object-[76%_56%]"
              />
            )}
          </div>
        </div>

        {/* Couche ordinateur 1 : dégradé émeraude à gauche et léger voile supérieur pour le menu */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #0B2A1C 0%, rgba(11, 42, 28, 0.98) 26%, rgba(11, 42, 28, 0.84) 34%, rgba(11, 42, 28, 0.30) 49%, rgba(11, 42, 28, 0.04) 68%, rgba(11, 42, 28, 0.14) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 42, 28, 0.52) 0%, rgba(11, 42, 28, 0.22) 13%, rgba(11, 42, 28, 0) 28%, rgba(11, 42, 28, 0) 64%, rgba(11, 42, 28, 0.56) 87%, #0B2A1C 100%)',
          }}
        />

        {/* Couche festive : orbes bokeh, cristaux de neige, étoiles et traînée dorée interactive */}
        <div aria-hidden="true" className="absolute inset-0 z-[4] pointer-events-none">
          <HolidaySparkles
            active={holidaySparklesActive}
            reducedMotion={reducedMotion}
            density="hero"
            interactive
            testId="hero-holiday-sparkles"
          />
        </div>

        {/* Rameau et boules HECM suspendus dans l'angle supérieur droit sur grand écran */}
        <HolidayHeroFrame
          active={holidaySparklesActive}
          reducedMotion={reducedMotion}
        />

        {/* Contenu principal : marge haute généreuse sur mobile pour dégager la façade */}
        <div className="relative z-10 w-full px-[4.4%] pt-[362px] sm:pt-[385px] pb-7 lg:pt-32 xl:pt-36 lg:pb-10">
          <div className="max-w-[590px]">
            <p
              className="inline-flex items-center gap-2 text-[13px] lg:text-[14px] font-medium tracking-[0.06em] uppercase text-[#F6F3EC] [text-shadow:0_1px_10px_rgba(11,42,28,0.85)] mb-2.5 animate-hero-fade"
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
        </div>
      </div>

      {/* Bandeau pleine largeur des 4 indicateurs clés (visible dès l’écran d’ouverture) */}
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
