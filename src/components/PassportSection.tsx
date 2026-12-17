import React, { useEffect, useRef, useState } from 'react';
import { SiteContent } from '../i18n/content';
import { renderPassportPaper } from '../utils/passportPaper';
import {
  STAMP_SPECS,
  computeActiveStepIndex,
  computeFinalSealMotion,
  computeNotebookMotion,
  computeStampTransform,
  smoothProgress,
} from '../utils/passportTimeline';

interface PassportSectionProps {
  content: SiteContent['passport'];
  onOpenEnrol: () => void;
  reducedMotion: boolean;
}

const STAMP_POSITIONS = [
  { cx: 168, cy: 266 },
  { cx: 432, cy: 266 },
  { cx: 168, cy: 486 },
  { cx: 432, cy: 486 },
];

export const PassportSection: React.FC<PassportSectionProps> = ({
  content,
  onOpenEnrol,
  reducedMotion,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [paperReady, setPaperReady] = useState(false);
  const [smoothedProgress, setSmoothedProgress] = useState(reducedMotion ? 1 : 0);

  const targetProgressRef = useRef(reducedMotion ? 1 : 0);
  const currentProgressRef = useRef(reducedMotion ? 1 : 0);
  const inViewRef = useRef(false);

  // Render procedural archival paper canvas in 48-row chunks after first paint
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return renderPassportPaper({
      canvas,
      logicalWidth: 600,
      logicalHeight: 780,
      onComplete: () => setPaperReady(true),
    });
  }, []);

  // Scroll + IntersectionObserver (200px margin) + framerate-independent RAF loop
  useEffect(() => {
    if (reducedMotion) {
      setSmoothedProgress(1);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    let lastTime = performance.now();

    const computeScrollTarget = () => {
      const rect = container.getBoundingClientRect();
      const headerOffset = 88;
      const stickyHeight = window.innerHeight - headerOffset;
      const scrollable = Math.max(container.offsetHeight - stickyHeight, 1);
      const passed = Math.max(0, headerOffset - rect.top);
      targetProgressRef.current = Math.max(0, Math.min(1, passed / scrollable));
    };

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;

      computeScrollTarget();
      const next = smoothProgress(currentProgressRef.current, targetProgressRef.current, dt);
      if (Math.abs(next - currentProgressRef.current) > 0.0004) {
        currentProgressRef.current = next;
        setSmoothedProgress(next);
      } else if (Math.abs(targetProgressRef.current - currentProgressRef.current) > 0.0004) {
        currentProgressRef.current = targetProgressRef.current;
        setSmoothedProgress(targetProgressRef.current);
      }

      if (inViewRef.current) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inViewRef.current = Boolean(entry?.isIntersecting);
        if (inViewRef.current) {
          computeScrollTarget();
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '200px 0px 200px 0px' }
    );

    observer.observe(container);
    computeScrollTarget();
    if (inViewRef.current) startLoop();

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const scrollToStep = (targetP: number) => {
    const container = containerRef.current;
    if (!container) return;
    if (reducedMotion) {
      setSmoothedProgress(1);
      return;
    }
    const headerOffset = 88;
    const stickyHeight = window.innerHeight - headerOffset;
    const scrollable = Math.max(container.offsetHeight - stickyHeight, 1);
    const containerTop = window.scrollY + container.getBoundingClientRect().top - headerOffset;
    const targetY = containerTop + targetP * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const p = reducedMotion ? 1 : smoothedProgress;
  const activeIdx = reducedMotion ? 3 : computeActiveStepIndex(p);
  const notebookMotion = reducedMotion
    ? { opacity: 1, translateY: 0, rotateDeg: 0 }
    : computeNotebookMotion(p);
  const finalSealMotion = reducedMotion
    ? { opacity: 1, scale: 1, visible: true }
    : computeFinalSealMotion(p);
  const ctaProgress = reducedMotion ? 1 : Math.max(0, Math.min(1, (p - 0.9) / 0.08));
  const headingReveal = reducedMotion ? 1 : Math.max(0, Math.min(1, p / 0.08));

  return (
    <section
      id="passeport"
      ref={containerRef}
      aria-labelledby="passeport-heading"
      data-testid="passport-section"
      data-progress={p.toFixed(2)}
      className={`relative bg-[#F6F3EC] text-[#14181A] border-b border-[#14181A]/10 ${
        reducedMotion ? 'py-20' : 'min-h-[300vh] lg:min-h-[360vh]'
      }`}
    >
      <div
        className={
          reducedMotion
            ? 'w-full px-[4.4%]'
            : 'sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))] w-full px-[4.4%] flex items-center'
        }
      >
        <div className="w-full max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-5 lg:gap-14 items-center">
          {/* Notebook first on mobile (44vh), right column on desktop */}
          <div className="order-1 lg:order-2 flex justify-center items-center">
            <div
              className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[460px] h-[42vh] lg:h-auto lg:max-h-[76svh] aspect-[600/780] mx-auto rounded-sm shadow-[0_20px_50px_rgba(11,42,28,0.14),0_4px_12px_rgba(20,24,26,0.08)] border border-[#14181A]/12 bg-[#F6F3EC] overflow-hidden"
              style={{
                opacity: notebookMotion.opacity,
                transform: `translate3d(0, ${notebookMotion.translateY}px, 0) rotate(${notebookMotion.rotateDeg}deg)`,
              }}
            >
              {/* Procedural Canvas Paper */}
              <canvas
                ref={canvasRef}
                data-testid="passport-paper-canvas"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full block"
                style={{
                  opacity: paperReady ? 1 : 0,
                  transitionProperty: 'opacity',
                  transitionDuration: '500ms',
                  transitionTimingFunction: 'var(--ease-sceau)',
                }}
              />

              {/* SVG Overlay: Notebook Header, 4 Ink-Filtered Stamps, Final Seal */}
              <svg
                viewBox="0 0 600 780"
                className="relative z-10 w-full h-full"
                role="img"
                aria-label={content.notebookHeader}
              >
                <defs>
                  {/* SVG Ink displacement filter (strictly limited to the 4 stamp elements) */}
                  <filter id="hecm-ink-filter" x="-15%" y="-15%" width="130%" height="130%">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.035"
                      numOctaves="2"
                      seed="1999"
                      result="noise"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="noise"
                      scale="3"
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                  </filter>

                  {/* Curved text paths for the 4 stamps */}
                  {STAMP_POSITIONS.map((pos, idx) => (
                    <path
                      key={idx}
                      id={`stamp-arc-${idx}`}
                      d={`M ${pos.cx - 56} ${pos.cy - 14} A 58 26 0 0 1 ${pos.cx + 56} ${pos.cy - 14}`}
                    />
                  ))}
                </defs>

                {/* Notebook top institutional header */}
                <g>
                  <text
                    x="300"
                    y="72"
                    textAnchor="middle"
                    fill="#0B2A1C"
                    fontFamily="'IBM Plex Sans', sans-serif"
                    fontWeight="600"
                    fontSize="12"
                    letterSpacing="3"
                  >
                    {content.notebookHeader}
                  </text>
                  <text
                    x="300"
                    y="98"
                    textAnchor="middle"
                    fill="#4A524E"
                    fontFamily="'EB Garamond', Georgia, serif"
                    fontWeight="600"
                    fontSize="19"
                  >
                    {content.notebookSubtitle}
                  </text>
                  <line
                    x1="60"
                    y1="118"
                    x2="540"
                    y2="118"
                    stroke="#0B2A1C"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                  />
                </g>

                {/* Subtle placeholder cell numbers in the 2x2 grid */}
                {content.steps.map((step, idx) => {
                  const pos = STAMP_POSITIONS[idx];
                  return (
                    <text
                      key={step.index}
                      x={pos.cx - 95}
                      y={pos.cy - 76}
                      fill="#4A524E"
                      fillOpacity="0.5"
                      fontFamily="'IBM Plex Sans', sans-serif"
                      fontSize="12"
                      fontWeight="500"
                    >
                      {step.index}
                    </text>
                  );
                })}

                {/* Four Ink-Filtered Stamps */}
                {STAMP_SPECS.map((spec, idx) => {
                  const step = content.steps[idx];
                  const pos = STAMP_POSITIONS[idx];
                  const tr = reducedMotion
                    ? { opacity: 1, scale: 1, rotateDeg: spec.endAngle, visible: true }
                    : computeStampTransform(p, spec);

                  return (
                    <g
                      key={spec.id}
                      data-testid={`passport-stamp-${idx + 1}`}
                      data-stamped={tr.opacity >= 0.9 ? 'true' : 'false'}
                      style={{
                        opacity: tr.opacity * 0.85,
                        visibility: tr.visible ? 'visible' : 'hidden',
                        transform: `translate3d(${pos.cx}px, ${pos.cy}px, 0) scale(${tr.scale}) rotate(${tr.rotateDeg}deg) translate3d(${-pos.cx}px, ${-pos.cy}px, 0)`,
                        transformOrigin: '0 0',
                      }}
                    >
                      <g filter="url(#hecm-ink-filter)">
                        {/* Outer 4px ellipse */}
                        <ellipse
                          cx={pos.cx}
                          cy={pos.cy}
                          rx="92"
                          ry="66"
                          fill="none"
                          stroke={spec.color}
                          strokeWidth="4"
                        />
                        {/* Inner 1.6px ellipse */}
                        <ellipse
                          cx={pos.cx}
                          cy={pos.cy}
                          rx="81"
                          ry="55"
                          fill="none"
                          stroke={spec.color}
                          strokeWidth="1.6"
                        />
                        {/* Curved validation arc text */}
                        <text
                          fill={spec.color}
                          fontFamily="'IBM Plex Sans', sans-serif"
                          fontWeight="600"
                          fontSize="9.5"
                          letterSpacing="1.4"
                        >
                          <textPath
                            href={`#stamp-arc-${idx}`}
                            startOffset="50%"
                            textAnchor="middle"
                          >
                            {step.stampTop}
                          </textPath>
                        </text>
                        {/* Central bold milestone word */}
                        <text
                          x={pos.cx}
                          y={pos.cy + 16}
                          textAnchor="middle"
                          fill={spec.color}
                          fontFamily="'EB Garamond', Georgia, serif"
                          fontWeight="600"
                          fontSize="26"
                          letterSpacing="1.8"
                        >
                          {step.stampWord}
                        </text>
                      </g>
                    </g>
                  );
                })}

                {/* Final HECM Official Seal (ellipse + École Leader banner) */}
                <g
                  data-testid="passport-final-seal"
                  style={{
                    opacity: finalSealMotion.opacity,
                    visibility: finalSealMotion.visible ? 'visible' : 'hidden',
                    transform: `translate3d(300px, 676px, 0) scale(${finalSealMotion.scale}) translate3d(-300px, -676px, 0)`,
                  }}
                >
                  <ellipse cx="300" cy="672" rx="92" ry="29" fill="#00A54F" />
                  <ellipse
                    cx="300"
                    cy="672"
                    rx="86"
                    ry="24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    strokeOpacity="0.9"
                  />
                  <text
                    x="300"
                    y="679"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="'EB Garamond', Georgia, serif"
                    fontWeight="600"
                    fontSize="28"
                    letterSpacing="2.5"
                  >
                    HECM
                  </text>
                  <g transform="translate(226, 688)">
                    <path
                      d="M 2 3 L 146 3 L 141 21 L 7 21 Z"
                      fill="#EE1C23"
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                    />
                    <text
                      x="74"
                      y="15.8"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="'IBM Plex Sans', sans-serif"
                      fontWeight="600"
                      fontSize="10.5"
                      letterSpacing="1.4"
                    >
                      ÉCOLE LEADER
                    </text>
                  </g>
                </g>
              </svg>
            </div>
          </div>

          {/* Text & Interactive Steps Column (order 2 on mobile, order 1 on desktop) */}
          <div className="order-2 lg:order-1 flex flex-col justify-center">
            <div
              style={{
                opacity: reducedMotion ? 1 : 0.3 + 0.7 * headingReveal,
                transform: reducedMotion ? 'none' : `translate3d(0, ${(1 - headingReveal) * 16}px, 0)`,
              }}
            >
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
                {content.kicker}
              </p>
              <h2
                id="passeport-heading"
                className="mt-2 font-display text-[clamp(1.75rem,3.3vw,3rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]"
              >
                {content.title}
              </h2>
              <p className="mt-3 text-[16px] lg:text-[18px] leading-[1.55] text-[#4A524E] max-w-[46ch]">
                {content.intro}
              </p>
            </div>

            {/* Steps list: Desktop shows all 4 with opacity 0.35 -> 1; Mobile shows only the active step (or all 4 if reducedMotion) */}
            <div className="mt-5 lg:mt-7 space-y-2 lg:space-y-3" role="list">
              {content.steps.map((step, idx) => {
                const isStamped = reducedMotion || p >= STAMP_SPECS[idx].start + 0.04;
                const isCurrentMobile = activeIdx === -1 ? idx === 0 : activeIdx === idx;

                return (
                  <div
                    key={step.index}
                    role="listitem"
                    className={`${
                      reducedMotion || isCurrentMobile ? 'block' : 'hidden lg:block'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => scrollToStep(step.scrollTarget)}
                      aria-current={activeIdx === idx ? 'step' : undefined}
                      className="w-full text-left px-3.5 py-2.5 lg:py-3 rounded border border-transparent hover:border-[#00743A]/35 hover:bg-white/60 cursor-pointer focus-ring-light"
                      style={{
                        opacity: isStamped ? 1 : 0.35,
                        transitionProperty: 'opacity, background-color, border-color',
                        transitionDuration: '250ms',
                        transitionTimingFunction: 'var(--ease-sceau)',
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-[13px] font-semibold tracking-[0.04em] text-[#00743A] tabular-nums">
                          {step.badge}
                        </span>
                        <span className="text-[12px] font-medium text-[#4A524E] tabular-nums">
                          {isStamped ? step.stampWord : ''}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[16px] lg:text-[17px] leading-[1.45] text-[#14181A]">
                        <strong className="font-semibold">{step.title}</strong>{' '}
                        <span className="text-[#4A524E] font-normal">{step.description}</span>
                      </p>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="mt-4 lg:mt-6">
              <div className="flex items-center justify-between text-[12px] text-[#4A524E] mb-1.5">
                <span>{content.progressLabel}</span>
                <span className="tabular-nums font-medium">{Math.round(p * 100)}%</span>
              </div>
              <div
                role="progressbar"
                aria-label={content.progressLabel}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(p * 100)}
                className="h-[3px] w-full bg-[#14181A]/12 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-[#00743A] origin-left"
                  style={{
                    transform: `scaleX(${p})`,
                  }}
                />
              </div>
            </div>

            {/* CTAs appearing at 0.90 -> 0.98 */}
            <div
              className="mt-5 flex flex-wrap items-center gap-3"
              style={{
                opacity: ctaProgress,
                transform: reducedMotion ? 'none' : `translate3d(0, ${(1 - ctaProgress) * 12}px, 0)`,
                pointerEvents: ctaProgress > 0.15 ? 'auto' : 'none',
              }}
            >
              <button
                type="button"
                onClick={onOpenEnrol}
                className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[15px] px-5 py-2.5 min-h-[44px] rounded whitespace-nowrap shrink-0 cursor-pointer focus-ring-light"
              >
                {content.primaryCta}
              </button>
              <a
                href="#formations"
                className="btn-hecm inline-flex items-center justify-center border border-[#00743A] text-[#00743A] hover:bg-[#00743A] hover:text-white font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded whitespace-nowrap shrink-0 focus-ring-light"
              >
                {content.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
