import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteContent } from '../i18n/content';
import { useRevealOnce } from '../hooks/useRevealOnce';
import { FORMATIONS_CATALOG } from '../data/formationsCatalog';
import { buildFormationsUrl, getCatalogBreakdown } from '../utils/formationsRouter';

interface FormationsSectionProps {
  content: SiteContent['formations'];
  onNavigate: (url: string) => void;
  reducedMotion: boolean;
}

const CARD_ID_TO_CYCLE: Record<string, string> = {
  licence: 'Licence (BAC+3)',
  master: 'Master (BAC+5)',
  toutes: 'Mobilité & E-learning',
};

export const FormationsSection: React.FC<FormationsSectionProps> = ({
  content,
  onNavigate,
  reducedMotion,
}) => {
  const { ref, visible } = useRevealOnce<HTMLElement>(reducedMotion);
  const { licenceCount, masterCount } = getCatalogBreakdown(FORMATIONS_CATALOG);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(url);
  };

  return (
    <section
      id="formations"
      ref={ref}
      aria-labelledby="formations-heading"
      className="bg-white text-[#14181A] py-16 lg:py-20 px-[4.4%]"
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
              id="formations-heading"
              className="mt-2 font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]"
            >
              {content.title}
            </h2>
          </div>

          <a
            href={buildFormationsUrl()}
            onClick={(e) => handleLinkClick(e, buildFormationsUrl())}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] py-2 min-h-[44px] focus-ring-light"
          >
            <span>Répertoire complet ({licenceCount} Licences · {masterCount} Masters)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {content.cards.map((card, idx) => {
            const targetUrl = buildFormationsUrl(
              undefined,
              CARD_ID_TO_CYCLE[card.id]
            );
            return (
              <article
                key={card.id}
                className={`group relative flex flex-col justify-between bg-[#F6F3EC]/55 border border-[#14181A]/14 hover:border-[#00743A] focus-within:border-[#00743A] rounded-sm p-7 lg:p-8 min-h-[300px] lg:min-h-[330px] reveal-item ${
                  visible ? 'is-visible' : ''
                } hover:-translate-y-[3px] focus-within:-translate-y-[3px] active:scale-[0.98]`}
                style={{
                  transitionDelay: visible ? `${100 + idx * 60}ms` : '0ms',
                  transitionProperty: 'opacity, transform, border-color',
                  transitionDuration: '200ms',
                  transitionTimingFunction: 'var(--ease-sceau)',
                }}
              >
                <div>
                  <h3 className="font-display text-[36px] lg:text-[42px] leading-[1.06] tracking-[-0.015em] text-[#14181A]">
                    <a
                      href={targetUrl}
                      onClick={(e) => handleLinkClick(e, targetUrl)}
                      className="after:absolute after:inset-0 focus-ring-light rounded-sm outline-none"
                    >
                      {card.title}
                    </a>
                  </h3>

                  <p className="mt-4 text-[17px] leading-[1.55] text-[#4A524E]">
                    {card.tagline}
                  </p>

                  <hr className="my-6 border-[#14181A]/12" />

                  <dl className="space-y-2.5 text-[15px]">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="font-medium text-[#14181A] shrink-0">
                        {card.durationLabel}
                      </dt>
                      <dd className="text-[#4A524E] sm:text-right">{card.durationValue}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="font-medium text-[#14181A] shrink-0">
                        {card.fieldsLabel}
                      </dt>
                      <dd className="text-[#4A524E] sm:text-right">{card.fieldsValue}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="font-medium text-[#14181A] shrink-0">
                        {card.feesLabel}
                      </dt>
                      <dd className="text-[#4A524E] sm:text-right">{card.feesValue}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 pt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] group-hover:text-[#00552B]">
                  <span>{card.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
