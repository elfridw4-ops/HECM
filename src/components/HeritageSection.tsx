import React, { useMemo, useState } from 'react';
import { Award, BookOpen, Building2, GraduationCap, Landmark } from 'lucide-react';
import {
  ACADEMIC_GOVERNANCE,
  FOUNDER_PROFILE,
  HERITAGE_EPOCHS,
  HERITAGE_MILESTONES,
  HeritageEpochId,
} from '../data/heritage';
import { useRevealOnce } from '../hooks/useRevealOnce';
import {
  countMilestonesByEpoch,
  filterHeritageMilestones,
} from '../utils/heritageTimeline';

interface HeritageSectionProps {
  sectionId?: string;
  reducedMotion: boolean;
}

export const HeritageSection: React.FC<HeritageSectionProps> = ({
  sectionId = 'histoire',
  reducedMotion,
}) => {
  const { ref, visible } = useRevealOnce<HTMLElement>(reducedMotion);
  const [selectedEpoch, setSelectedEpoch] = useState<HeritageEpochId>('toutes');

  const epochCounts = useMemo(
    () => countMilestonesByEpoch(HERITAGE_MILESTONES),
    []
  );

  const visibleMilestones = useMemo(
    () => filterHeritageMilestones(HERITAGE_MILESTONES, selectedEpoch),
    [selectedEpoch]
  );

  const headingId = `${sectionId}-heading`;

  return (
    <section
      id={sectionId}
      ref={ref}
      aria-labelledby={headingId}
      className="bg-[#F6F3EC] text-[#14181A] py-16 lg:py-20 px-[4.4%] border-b border-[#14181A]/10"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* En-tête éditorial */}
        <div
          className={`pb-6 border-b border-[#14181A]/12 reveal-item ${
            visible ? 'is-visible' : ''
          }`}
        >
          <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
            Histoire, Fondateur &amp; Gouvernance
          </p>
          <h2
            id={headingId}
            className="mt-2 font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance] max-w-[26ch]"
          >
            De 80 étudiants en 1999 aux 10 campus d’aujourd’hui.
          </h2>
          <p className="mt-3.5 text-[17px] leading-[1.6] text-[#4A524E] max-w-[68ch]">
            Portée depuis 1999 par son fondateur Dr Bonaventure Aké Natondé et renforcée par
            une gouvernance académique issue de l’enseignement supérieur béninois et du CAMES,
            HECM — École Leader conjugue implantation territoriale, recherche appliquée et insertion.
          </p>
        </div>

        {/* Bloc principal 12 colonnes : Fondateur à gauche, Gouvernance & chiffres à droite */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Colonne gauche : Fondateur & Promoteur */}
          <div
            className={`lg:col-span-7 space-y-6 reveal-item ${
              visible ? 'is-visible' : ''
            }`}
          >
            <article className="bg-white border border-[#14181A]/12 rounded-sm overflow-hidden">
              <figure className="border-b border-[#14181A]/10">
                <img
                  src={FOUNDER_PROFILE.photoSrc}
                  alt={FOUNDER_PROFILE.photoAlt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/9] object-cover"
                />
                <figcaption className="px-5 sm:px-6 py-2.5 text-[13px] text-[#4A524E] bg-[#FBF9F4] border-t border-[#14181A]/8">
                  {FOUNDER_PROFILE.photoCaption}
                </figcaption>
              </figure>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#14181A]/10">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                      {FOUNDER_PROFILE.kicker}
                    </p>
                    <h3 className="mt-1 font-display text-[clamp(1.65rem,2.4vw,2.15rem)] leading-[1.15] text-[#14181A]">
                      {FOUNDER_PROFILE.name}
                    </h3>
                  </div>
                  <span className="text-[13px] font-medium text-[#4A524E] tabular-nums">
                    {FOUNDER_PROFILE.role}
                  </span>
                </div>

                <p className="mt-4 text-[16px] leading-[1.65] text-[#14181A]">
                  {FOUNDER_PROFILE.lead}
                </p>

                {/* Parcours académique et professionnel */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#14181A]/10">
                  <div>
                    <h4 className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.07em] text-[#00743A]">
                      <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Formation universitaire</span>
                    </h4>
                    <dl className="mt-3.5 space-y-3 text-[14px]">
                      {FOUNDER_PROFILE.academicPath.map((deg) => (
                        <div key={deg.year} className="grid grid-cols-[52px_1fr] gap-2">
                          <dt className="font-semibold text-[#B5121B] tabular-nums">
                            {deg.year}
                          </dt>
                          <dd>
                            <span className="font-medium text-[#14181A] block">
                              {deg.title}
                            </span>
                            <span className="text-[13px] text-[#4A524E] leading-[1.45]">
                              {deg.detail}
                            </span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.07em] text-[#00743A]">
                      <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Itinéraire de gestion</span>
                    </h4>
                    <dl className="mt-3.5 space-y-3 text-[14px]">
                      {FOUNDER_PROFILE.careerBeforeHecm.map((step) => (
                        <div key={step.period} className="border-b border-[#14181A]/8 pb-2.5 last:border-b-0 last:pb-0">
                          <dt className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-medium text-[#14181A]">
                              {step.institution}
                            </span>
                            <span className="text-[12px] font-semibold text-[#00743A] tabular-nums">
                              {step.period}
                            </span>
                          </dt>
                          <dd className="mt-0.5 text-[13px] text-[#4A524E] leading-[1.45]">
                            {step.role}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                {/* Citations attestées */}
                <div className="mt-6 pt-5 border-t border-[#14181A]/12 grid grid-cols-1 md:grid-cols-2 gap-5">
                  {FOUNDER_PROFILE.quotes.map((quote) => (
                    <figure
                      key={quote.text}
                      className="bg-[#F6F3EC] border border-[#14181A]/10 rounded-sm p-4"
                    >
                      <blockquote className="font-display text-[19px] leading-[1.32] text-[#0B2A1C]">
                        {quote.text}
                      </blockquote>
                      <figcaption className="mt-2 text-[12.5px] leading-[1.45] text-[#4A524E]">
                        {quote.context}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* Colonne droite : Gouvernance académique & chiffres clés */}
          <div
            className={`lg:col-span-5 space-y-5 reveal-item ${
              visible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: visible ? '90ms' : '0ms' }}
          >
            {/* Carte Direction Académique */}
            <article className="bg-[#0B2A1C] text-[#F6F3EC] border border-[#F6F3EC]/15 rounded-sm p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F7D97E]">
                <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{ACADEMIC_GOVERNANCE.kicker}</span>
              </div>

              <h3 className="mt-2.5 font-display text-[28px] leading-[1.15] text-[#F6F3EC]">
                {ACADEMIC_GOVERNANCE.director.name}
              </h3>
              <p className="mt-1 text-[15px] font-medium text-[#FFF2B8]">
                {ACADEMIC_GOVERNANCE.director.title}
              </p>
              <p className="mt-1 text-[13px] text-[#F6F3EC]/80 tabular-nums">
                {ACADEMIC_GOVERNANCE.director.appointed} · {ACADEMIC_GOVERNANCE.director.formerRole}
              </p>

              <p className="mt-4 pt-4 border-t border-[#F6F3EC]/15 text-[15px] leading-[1.6] text-[#F6F3EC]/90">
                {ACADEMIC_GOVERNANCE.director.summary}
              </p>
            </article>

            {/* Grille des 4 chiffres repères vérifiés */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ACADEMIC_GOVERNANCE.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white border border-[#14181A]/12 rounded-sm p-4 sm:p-5"
                >
                  <p className="font-display text-[28px] leading-none text-[#00743A] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[14px] font-semibold text-[#14181A]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-[1.45] text-[#4A524E]">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Filières techniques & laboratoires */}
            <div className="bg-white border border-[#14181A]/12 rounded-sm p-5 sm:p-6 space-y-4">
              {ACADEMIC_GOVERNANCE.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className={idx > 0 ? 'pt-4 border-t border-[#14181A]/10' : ''}
                >
                  <h4 className="flex items-center gap-2 text-[14px] font-semibold text-[#14181A]">
                    {idx === 0 ? (
                      <BookOpen className="w-4 h-4 text-[#00743A] shrink-0" aria-hidden="true" />
                    ) : (
                      <Award className="w-4 h-4 text-[#B5121B] shrink-0" aria-hidden="true" />
                    )}
                    <span>{pillar.title}</span>
                  </h4>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4A524E]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chronologie institutionnelle filtrable (1999–2026) */}
        <div
          className={`mt-12 pt-10 border-t border-[#14181A]/12 reveal-item ${
            visible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: visible ? '140ms' : '0ms' }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
                Repères chronologiques (1999–2026)
              </p>
              <h3 className="mt-1.5 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] leading-[1.15] text-[#14181A]">
                Une trajectoire vérifiée sur près de trois décennies.
              </h3>
            </div>

            <div
              role="group"
              aria-label="Filtrer la chronologie institutionnelle de HECM"
              className="flex flex-wrap gap-2"
            >
              {HERITAGE_EPOCHS.map((epoch) => {
                const isActive = selectedEpoch === epoch.id;
                return (
                  <button
                    key={epoch.id}
                    type="button"
                    onClick={() => setSelectedEpoch(epoch.id)}
                    aria-pressed={isActive}
                    data-testid={`heritage-filter-${epoch.id}`}
                    className={`btn-hecm inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-sm border text-[13.5px] font-medium cursor-pointer focus-ring-light ${
                      isActive
                        ? 'bg-[#0B2A1C] border-[#0B2A1C] text-[#F6F3EC]'
                        : 'bg-white border-[#14181A]/18 text-[#14181A] hover:border-[#00743A] hover:text-[#00743A]'
                    }`}
                  >
                    <span>{epoch.label}</span>
                    <span
                      className={`text-[12px] tabular-nums ${
                        isActive ? 'text-[#F7D97E]' : 'text-[#4A524E]'
                      }`}
                    >
                      ({epochCounts[epoch.id]})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="heritage-timeline-grid"
            className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {visibleMilestones.map((item) => (
              <article
                key={item.id}
                data-testid={`heritage-card-${item.id}`}
                className="bg-white border border-[#14181A]/12 rounded-sm p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#14181A]/8">
                    <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#B5121B] tabular-nums">
                      {item.dateLabel}
                    </span>
                    <span className="text-[12px] text-[#4A524E] text-right">
                      {item.location}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-[20px] leading-[1.22] text-[#14181A]">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-[14px] leading-[1.55] text-[#4A524E]">
                    {item.summary}
                  </p>
                </div>

                <p className="mt-4 pt-3 border-t border-[#14181A]/10 text-[13px] font-medium text-[#00743A] tabular-nums">
                  {item.highlight}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
