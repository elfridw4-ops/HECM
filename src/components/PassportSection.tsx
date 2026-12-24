import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteContent } from '../i18n/content';
import { useRevealOnce } from '../hooks/useRevealOnce';

interface PassportSectionProps {
  content: SiteContent['passport'];
  onOpenEnrol: () => void;
  onNavigate?: (url: string) => void;
  reducedMotion: boolean;
}

export const PassportSection: React.FC<PassportSectionProps> = ({
  content,
  onOpenEnrol,
  onNavigate,
  reducedMotion,
}) => {
  const { ref, visible } = useRevealOnce<HTMLElement>(reducedMotion);
  const leadStep = content.steps[0];

  return (
    <section
      id="passeport"
      ref={ref}
      aria-labelledby="passeport-heading"
      data-testid="passport-section"
      className="bg-[#F6F3EC] text-[#14181A] py-16 lg:py-20 px-[4.4%] border-b border-[#14181A]/10"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Colonne gauche : synthèse éditoriale en 4 étapes et boutons d’action */}
        <div className={`lg:col-span-6 reveal-item ${visible ? 'is-visible' : ''}`}>
          <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
            {content.kicker}
          </p>
          <h2
            id="passeport-heading"
            className="mt-2 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]"
          >
            {content.title}
          </h2>
          <p className="mt-3 text-[17px] leading-[1.6] text-[#4A524E] max-w-[50ch]">
            {content.intro}
          </p>

          <ol className="mt-6 divide-y divide-[#14181A]/12 border-t border-b border-[#14181A]/12">
            {content.steps.map((step, idx) => (
              <li
                key={step.index}
                className="py-3 flex items-baseline justify-between gap-4 text-[15px]"
              >
                <span className="flex items-baseline gap-3 min-w-0">
                  <span
                    className={`font-semibold text-[13px] tabular-nums shrink-0 ${
                      idx % 2 === 1 ? 'text-[#B5121B]' : 'text-[#00743A]'
                    }`}
                  >
                    {step.index}
                  </span>
                  <span className="font-medium text-[#14181A] truncate">
                    {step.title}
                  </span>
                </span>
                <span className="text-[12px] uppercase tracking-[0.06em] text-[#4A524E] shrink-0">
                  {step.stampWord}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenEnrol}
              className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[15px] px-6 py-3 min-h-[48px] rounded whitespace-nowrap shrink-0 cursor-pointer focus-ring-light"
            >
              {content.primaryCta}
            </button>
            <a
              href="/international"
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
                onNavigate('/international');
              }}
              className="btn-hecm inline-flex items-center gap-2 border border-[#00743A] text-[#00743A] hover:bg-[#00552B] hover:border-[#00552B] hover:text-white font-medium text-[15px] px-5 py-3 min-h-[48px] rounded whitespace-nowrap shrink-0 focus-ring-light"
            >
              <span>Découvrir le Passeport HECM</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Colonne droite : visuel documentaire principal renvoyant vers /international */}
        {leadStep && (
          <div
            className={`lg:col-span-6 reveal-item ${visible ? 'is-visible' : ''}`}
            style={{ transitionDelay: visible ? '80ms' : '0ms' }}
          >
            <figure className="bg-white border border-[#14181A]/12 rounded-sm shadow-[0_18px_42px_rgba(11,42,28,0.08)] overflow-hidden">
              <div className="relative aspect-[16/10] w-full bg-[#0B2A1C] overflow-hidden">
                <img
                  src={leadStep.imageSrc}
                  alt={leadStep.altText}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 px-3 py-1.5 rounded-sm bg-[#0B2A1C]/88 text-[#F6F3EC] text-[12px] font-medium tracking-[0.05em] uppercase tabular-nums border border-[#F6F3EC]/20"
                >
                  {leadStep.stampTop}
                </span>
              </div>
              <figcaption className="px-5 py-3.5 text-[14px] leading-[1.5] text-[#4A524E] border-t border-[#14181A]/10">
                {leadStep.photoCaption}
              </figcaption>
            </figure>
          </div>
        )}
      </div>
    </section>
  );
};
