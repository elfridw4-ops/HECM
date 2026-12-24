import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteContent } from '../i18n/content';
import { useRevealOnce } from '../hooks/useRevealOnce';

interface AdmissionsSectionProps {
  content: SiteContent['admissions'];
  onOpenEnrol: () => void;
  onOpenAdviser: () => void;
  onNavigate?: (url: string) => void;
  reducedMotion: boolean;
}

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({
  content,
  onOpenEnrol,
  onOpenAdviser,
  onNavigate,
  reducedMotion,
}) => {
  const { ref, visible } = useRevealOnce<HTMLElement>(reducedMotion);

  return (
    <section
      id="admissions"
      ref={ref}
      aria-labelledby="admissions-heading"
      className="bg-[#0B2A1C] text-[#F6F3EC] py-16 lg:py-20 px-[4.4%]"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Colonne gauche : surtitre, titre, introduction, boutons d’action et lien vers /admissions */}
        <div className={`lg:col-span-6 reveal-item ${visible ? 'is-visible' : ''}`}>
          <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#F6F3EC]/75">
            {content.kicker}
          </p>
          <h2
            id="admissions-heading"
            className="mt-2 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] tracking-[-0.015em] text-[#F6F3EC] [text-wrap:balance]"
          >
            Une admission claire, coûts affichés.
          </h2>
          <p className="mt-4 text-[17px] lg:text-[18px] leading-[1.6] text-[#F6F3EC]/86 max-w-[48ch]">
            {content.intro}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenEnrol}
              className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[15px] px-6 py-3 min-h-[48px] rounded whitespace-nowrap shrink-0 cursor-pointer focus-ring-dark"
            >
              {content.primaryCta}
            </button>
            <button
              type="button"
              onClick={onOpenAdviser}
              className="btn-hecm inline-flex items-center justify-center border border-[#F6F3EC]/45 text-[#F6F3EC] hover:bg-[#F6F3EC]/12 font-medium text-[15px] px-5 py-3 min-h-[48px] rounded whitespace-nowrap shrink-0 cursor-pointer focus-ring-dark"
            >
              {content.secondaryCta}
            </button>
          </div>

          <div className="mt-5">
            <a
              href="/admissions"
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
                onNavigate('/admissions');
              }}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-[#00A54F] hover:text-[#F6F3EC] underline-offset-4 hover:underline py-1 focus-ring-dark"
            >
              <span>Voir la procédure complète, les pièces et le simulateur</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Colonne droite : fiche concise frais, calendrier et portails (le détail 01–04 est sur /admissions) */}
        <div
          className={`lg:col-span-6 reveal-item ${visible ? 'is-visible' : ''}`}
          style={{ transitionDelay: visible ? '80ms' : '0ms' }}
        >
          <div className="border border-[#F6F3EC]/22 rounded-sm p-6 lg:p-8 bg-[#0B2A1C]">
            <dl className="space-y-4">
              <div>
                <dt className="text-[13px] uppercase tracking-[0.06em] text-[#F6F3EC]/70">
                  {content.feeLabel}
                </dt>
                <dd className="mt-1 font-display text-[28px] leading-tight text-[#F6F3EC] tabular-nums">
                  {content.feeValue}
                </dd>
              </div>
              <div className="pt-4 border-t border-[#F6F3EC]/14">
                <dt className="text-[13px] uppercase tracking-[0.06em] text-[#F6F3EC]/70">
                  {content.calendarLabel}
                </dt>
                <dd className="mt-1 text-[16px] text-[#F6F3EC]/88">
                  {content.calendarValue}
                </dd>
                <dd className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-[#F6F3EC]/82 tabular-nums">
                  <a
                    href={content.contactPhoneHref}
                    className="hover:text-[#F6F3EC] underline-offset-4 hover:underline focus-ring-dark"
                  >
                    {content.contactPhone}
                  </a>
                  <span aria-hidden="true" className="text-[#F6F3EC]/35">
                    ·
                  </span>
                  <a
                    href={`mailto:${content.contactEmail}`}
                    className="hover:text-[#F6F3EC] underline-offset-4 hover:underline focus-ring-dark"
                  >
                    {content.contactEmail}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-6 pt-4 border-t border-[#F6F3EC]/14 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
              <a
                href={content.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F6F3EC]/90 hover:text-white underline underline-offset-4 focus-ring-dark"
              >
                {content.portalLabel} ↗
              </a>
              <a
                href={content.elearningUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F6F3EC]/80 hover:text-white underline underline-offset-4 focus-ring-dark"
              >
                {content.elearningLabel} ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
