import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStep = content.steps[activeIndex] ?? content.steps[0];
  const isAccentCrimson = activeIndex % 2 === 1;

  return (
    <section
      id="passeport"
      ref={ref}
      aria-labelledby="passeport-heading"
      data-testid="passport-section"
      className="bg-[#F6F3EC] text-[#14181A] py-20 px-[4.4%] border-b border-[#14181A]/10"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-10 lg:gap-16 items-start">
          {/* Left column: Heading, 4 interactive proof steps & immediate CTAs */}
          <div className={`reveal-item ${visible ? 'is-visible' : ''}`}>
            <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
              {content.kicker}
            </p>
            <h2
              id="passeport-heading"
              className="mt-2 font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]"
            >
              {content.title}
            </h2>
            <p className="mt-3 text-[17px] lg:text-[18px] leading-[1.6] text-[#4A524E] max-w-[46ch]">
              {content.intro}
            </p>

            {/* 4 Interactive Step Selectors */}
            <div
              role="tablist"
              aria-label={content.kicker}
              className="mt-7 divide-y divide-[#14181A]/12 border-t border-b border-[#14181A]/12"
            >
              {content.steps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.index}
                    type="button"
                    role="tab"
                    id={`passeport-tab-${idx}`}
                    aria-selected={isActive}
                    aria-controls="passeport-proof-panel"
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        const next = (idx + 1) % content.steps.length;
                        setActiveIndex(next);
                        document.getElementById(`passeport-tab-${next}`)?.focus();
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        const prev = (idx - 1 + content.steps.length) % content.steps.length;
                        setActiveIndex(prev);
                        document.getElementById(`passeport-tab-${prev}`)?.focus();
                      }
                    }}
                    className={`w-full text-left py-4 px-4 sm:px-5 rounded-sm cursor-pointer focus-ring-light ${
                      isActive
                        ? 'bg-white shadow-[0_6px_20px_rgba(11,42,28,0.06)]'
                        : 'hover:bg-white/60'
                    }`}
                    style={{
                      transitionProperty: 'background-color, box-shadow',
                      transitionDuration: '200ms',
                      transitionTimingFunction: 'var(--ease-sceau)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`text-[13px] font-semibold tracking-[0.04em] tabular-nums ${
                          isActive
                            ? idx % 2 === 1
                              ? 'text-[#B5121B]'
                              : 'text-[#00743A]'
                            : 'text-[#4A524E]'
                        }`}
                      >
                        {step.badge}
                      </span>
                      <span
                        className={`text-[12px] font-semibold tracking-[0.06em] uppercase tabular-nums ${
                          isActive ? 'text-[#14181A]' : 'text-[#4A524E]/75'
                        }`}
                      >
                        {step.stampWord}
                      </span>
                    </div>

                    <p className="mt-1 text-[16px] lg:text-[17px] leading-[1.5] text-[#14181A]">
                      <strong className="font-semibold">{step.title}</strong>{' '}
                      <span className="text-[#4A524E] font-normal">{step.description}</span>
                    </p>

                    {isActive && (
                      <p className="mt-2.5 flex items-center gap-2 text-[14px] font-medium text-[#00743A]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{step.proofHighlight}</span>
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Immediate CTAs */}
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

          {/* Right column: Real Photographic Proof Passe-Partout */}
          <div
            className={`lg:sticky lg:top-[calc(var(--header-h)+28px)] reveal-item ${
              visible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: visible ? '80ms' : '0ms' }}
          >
            <div
              id="passeport-proof-panel"
              role="tabpanel"
              aria-labelledby={`passeport-tab-${activeIndex}`}
              className="bg-white border border-[#14181A]/12 rounded-sm shadow-[0_20px_50px_rgba(11,42,28,0.10),0_4px_12px_rgba(20,24,26,0.05)] overflow-hidden"
            >
              {/* Crisp 16:9 documentary photograph */}
              <div className="relative aspect-video w-full bg-[#0B2A1C] overflow-hidden">
                {content.steps.map((step, idx) => (
                  <img
                    key={step.index}
                    src={step.imageSrc}
                    alt={step.altText}
                    width={1200}
                    height={675}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    aria-hidden={idx !== activeIndex}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                    style={{
                      opacity: idx === activeIndex ? 1 : 0,
                      pointerEvents: idx === activeIndex ? 'auto' : 'none',
                      transitionProperty: reducedMotion ? 'none' : 'opacity',
                      transitionDuration: '240ms',
                      transitionTimingFunction: 'var(--ease-sceau)',
                    }}
                  />
                ))}

                {/* Clean subtle institutional tag top-left */}
                <div
                  className="pointer-events-none absolute bottom-3 left-3 px-3 py-1.5 rounded-sm bg-[#0B2A1C]/88 text-[#F6F3EC] text-[12px] font-medium tracking-[0.05em] uppercase tabular-nums border border-[#F6F3EC]/20"
                  aria-hidden="true"
                >
                  {activeStep.stampTop}
                </div>
              </div>

              {/* Verification Cartouche below image */}
              <div aria-live="polite" className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#14181A]/10">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={`font-display text-[28px] leading-none tabular-nums ${
                        isAccentCrimson ? 'text-[#B5121B]' : 'text-[#00743A]'
                      }`}
                    >
                      {activeStep.index}
                    </span>
                    <span className="font-display text-[28px] leading-tight text-[#14181A]">
                      {activeStep.title}
                    </span>
                  </div>

                  {/* Crisp validation seal chip-free border stamp */}
                  <span
                    className={`px-2.5 py-0.5 border text-[11px] font-semibold tracking-[0.08em] uppercase rounded-sm ${
                      isAccentCrimson
                        ? 'border-[#B5121B]/50 text-[#B5121B]'
                        : 'border-[#00743A]/50 text-[#00743A]'
                    }`}
                  >
                    {activeStep.stampWord}
                  </span>
                </div>

                <p className="mt-3 text-[15px] leading-[1.55] text-[#14181A]">
                  {activeStep.photoCaption}
                </p>
                <p className="mt-1.5 text-[14px] text-[#4A524E]">
                  {activeStep.proofHighlight}
                </p>

                {/* 4-Step Thumbnail Proof Strip */}
                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t border-[#14181A]/10">
                  {content.steps.map((step, idx) => {
                    const isThumbActive = idx === activeIndex;
                    return (
                      <button
                        key={step.index}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`${step.badge} : ${step.title}`}
                        aria-current={isThumbActive ? 'true' : undefined}
                        className={`group relative rounded-sm overflow-hidden border text-left cursor-pointer focus-ring-light ${
                          isThumbActive
                            ? 'border-[#B5121B] ring-1 ring-[#B5121B]'
                            : 'border-[#14181A]/15 opacity-75 hover:opacity-100'
                        }`}
                        style={{
                          transitionProperty: 'opacity, border-color',
                          transitionDuration: '180ms',
                        }}
                      >
                        <div className="aspect-video w-full bg-[#0B2A1C] overflow-hidden">
                          <img
                            src={step.imageSrc}
                            alt=""
                            aria-hidden="true"
                            width={300}
                            height={169}
                            loading="lazy"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <span className="block px-2 py-1.5 text-[11px] leading-tight font-semibold text-[#14181A] bg-[#F6F3EC]/75 tabular-nums">
                          {step.index} · {step.stampWord}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
