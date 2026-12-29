import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  HERITAGE_EPOCHS,
  HeritageEpochId,
  HeritageMilestone,
} from '../data/heritage';
import {
  SerpentineAnchor,
  buildSerpentinePathD,
  computeAnchorProgressRatios,
  computeScrollProgress,
  getMilestoneSide,
  resolveActiveAndReachedFromRatios,
} from '../utils/heritageTimeline';

interface HeritageScrollyTimelineProps {
  milestones: readonly HeritageMilestone[];
  selectedEpoch: HeritageEpochId;
  onSelectEpoch: (epoch: HeritageEpochId) => void;
  epochCounts: Record<HeritageEpochId, number>;
  reducedMotion: boolean;
}

interface MeasuredLayout {
  width: number;
  height: number;
  anchors: SerpentineAnchor[];
  topRatios: number[];
  pathD: string;
}

const EMPTY_LAYOUT: MeasuredLayout = {
  width: 0,
  height: 0,
  anchors: [],
  topRatios: [],
  pathD: '',
};

const PATH_LENGTH = 1000;

export const HeritageScrollyTimeline: React.FC<HeritageScrollyTimelineProps> = ({
  milestones,
  selectedEpoch,
  onSelectEpoch,
  epochCounts,
  reducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressPathRef = useRef<SVGPathElement | null>(null);
  const haloPathRef = useRef<SVGPathElement | null>(null);
  const headGroupRef = useRef<SVGGElement | null>(null);
  const stickyBarFillRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const totalPathLenRef = useRef(0);

  const [layout, setLayout] = useState<MeasuredLayout>(EMPTY_LAYOUT);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reachedMaxIndex, setReachedMaxIndex] = useState(0);

  const milestoneKey = useMemo(
    () => milestones.map((m) => m.id).join('|'),
    [milestones]
  );

  /** Mesure les coordonnées réelles des cartes pour tracer la courbe en S */
  const measureLayout = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    if (cRect.width < 100 || milestones.length === 0) {
      setLayout(EMPTY_LAYOUT);
      return;
    }

    const anchors: SerpentineAnchor[] = [];
    milestones.forEach((_, idx) => {
      const card = cardRefs.current[idx];
      if (!card) return;
      const r = card.getBoundingClientRect();
      const centerX = r.left - cRect.left + r.width / 2;
      const topY = r.top - cRect.top;
      const bottomY = r.bottom - cRect.top;
      anchors.push({
        topX: centerX,
        topY,
        bottomX: centerX,
        bottomY,
        side: getMilestoneSide(idx),
      });
    });

    if (anchors.length !== milestones.length) return;

    setLayout({
      width: cRect.width,
      height: cRect.height,
      anchors,
      topRatios: computeAnchorProgressRatios(anchors),
      pathD: buildSerpentinePathD(anchors),
    });
  }, [milestones]);

  /** Met à jour directement les propriétés SVG et barres sans re-render 60Hz */
  const applyScrollProgress = useCallback(
    (progress: number) => {
      const clamped = reducedMotion ? 1 : Math.max(0, Math.min(1, progress));
      const dashOffset = String(PATH_LENGTH * (1 - clamped));

      if (progressPathRef.current) {
        progressPathRef.current.style.strokeDashoffset = dashOffset;
      }
      if (haloPathRef.current) {
        haloPathRef.current.style.strokeDashoffset = dashOffset;
      }
      if (stickyBarFillRef.current) {
        stickyBarFillRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
      }
      if (containerRef.current) {
        containerRef.current.dataset.scrollProgress = clamped.toFixed(2);
      }

      const pathEl = progressPathRef.current;
      const headEl = headGroupRef.current;
      if (pathEl && headEl && totalPathLenRef.current > 0) {
        const pt = pathEl.getPointAtLength(totalPathLenRef.current * clamped);
        headEl.setAttribute(
          'transform',
          `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`
        );
        headEl.style.opacity = clamped > 0.01 ? '1' : '0.85';
      }

      if (!reducedMotion) {
        const { activeIndex: nextActive, reachedMaxIndex: nextReached } =
          resolveActiveAndReachedFromRatios(clamped, layout.topRatios);
        setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
        setReachedMaxIndex((prev) => (prev === nextReached ? prev : nextReached));
      }
    },
    [layout.topRatios, reducedMotion]
  );

  // Recalcule le tracé SVG lors du montage, du redimensionnement et des filtres
  useLayoutEffect(() => {
    measureLayout();
    cardRefs.current = cardRefs.current.slice(0, milestones.length);
    rowRefs.current = rowRefs.current.slice(0, milestones.length);
    setActiveIndex(0);
    setReachedMaxIndex(reducedMotion ? Math.max(0, milestones.length - 1) : 0);
  }, [measureLayout, milestoneKey, milestones.length, reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rafMeasure = requestAnimationFrame(() => measureLayout());
    const ro = new ResizeObserver(() => measureLayout());
    ro.observe(container);
    window.addEventListener('resize', measureLayout);

    return () => {
      cancelAnimationFrame(rafMeasure);
      ro.disconnect();
      window.removeEventListener('resize', measureLayout);
    };
  }, [measureLayout, milestoneKey]);

  // Met à jour la longueur réelle du tracé après chaque recalcul du pathD
  useEffect(() => {
    if (progressPathRef.current && layout.pathD) {
      totalPathLenRef.current = progressPathRef.current.getTotalLength();
    } else {
      totalPathLenRef.current = 0;
    }

    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const progress = computeScrollProgress(
      rect.top,
      rect.height,
      window.innerHeight,
      0.58
    );
    applyScrollProgress(progress);
  }, [applyScrollProgress, layout.pathD]);

  // Écouteur de défilement fluide via requestAnimationFrame
  useEffect(() => {
    if (reducedMotion) {
      applyScrollProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const progress = computeScrollProgress(
        rect.top,
        rect.height,
        window.innerHeight,
        0.58
      );
      applyScrollProgress(progress);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [applyScrollProgress, milestoneKey, reducedMotion]);

  const handleJumpToMilestone = (index: number) => {
    const target = rowRefs.current[index];
    if (!target) return;
    setActiveIndex(index);
    const headerOffset = 216;
    const top =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const activeMilestone = milestones[activeIndex] ?? milestones[0];
  const firstAnchor = layout.anchors[0];

  return (
    <div className="mt-12 pt-10 border-t border-[#14181A]/12">
      {/* En-tête & filtres par thématique */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
            Repères chronologiques (1999–2026)
          </p>
          <h3 className="mt-1.5 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] leading-[1.15] text-[#14181A] [text-wrap:balance]">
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
                onClick={() => onSelectEpoch(epoch.id)}
                aria-pressed={isActive}
                data-testid={`heritage-filter-${epoch.id}`}
                className={`btn-hecm inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-sm border text-[13.5px] font-medium cursor-pointer whitespace-nowrap shrink-0 focus-ring-light ${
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

      {/* Barre de lecture éditoriale fixe (desktop uniquement) */}
      {milestones.length > 1 && activeMilestone && (
        <div
          data-testid="heritage-scrolly-bar"
          className="hidden lg:block sticky top-[var(--header-h)] z-20 mt-8 pt-7 bg-[#F6F3EC] border-b border-[#14181A]/12"
        >
          <div className="flex items-center justify-between gap-6 py-3 border-t border-[#14181A]/10">
            <div className="flex items-baseline gap-3 min-w-0">
              <span className="font-display text-[26px] leading-none text-[#B5121B] tabular-nums shrink-0">
                {activeMilestone.year}
              </span>
              <span className="text-[14px] font-medium text-[#14181A] truncate">
                {activeMilestone.title}
              </span>
            </div>

            <nav
              aria-label="Accès rapide aux années repères"
              className="flex items-center gap-1 shrink-0"
            >
              {milestones.map((item, idx) => {
                const isCurrent = idx === activeIndex;
                const isPassed = idx <= reachedMaxIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJumpToMilestone(idx)}
                    aria-current={isCurrent ? 'step' : undefined}
                    aria-label={`Aller à l’étape ${item.year} : ${item.title}`}
                    className={`px-2.5 py-1.5 text-[12.5px] font-medium tabular-nums rounded-sm transition-colors cursor-pointer whitespace-nowrap focus-ring-light ${
                      isCurrent
                        ? 'bg-[#0B2A1C] text-[#F6F3EC]'
                        : isPassed
                          ? 'text-[#00743A] hover:bg-[#00743A]/10'
                          : 'text-[#4A524E] hover:text-[#14181A] hover:bg-[#14181A]/5'
                    }`}
                  >
                    {item.year}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Rail fin de progression continue */}
          <div className="h-[2px] w-full bg-[#14181A]/10 overflow-hidden">
            <div
              ref={stickyBarFillRef}
              className="h-full w-full bg-[#00743A] origin-left will-change-transform"
              style={{ transform: reducedMotion ? 'scaleX(1)' : 'scaleX(0)' }}
            />
          </div>
        </div>
      )}

      {/* Parcours chronologique : ruban en S sur desktop, rail vertical sur mobile */}
      <div
        ref={containerRef}
        data-testid="heritage-timeline-grid"
        data-scroll-progress={reducedMotion ? '1.00' : '0.00'}
        className="relative mt-8 lg:mt-10 pl-8 lg:pl-0"
      >
        {/* Rail vertical continu sur mobile / tablette */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute left-[11px] top-4 bottom-4 w-px bg-[#14181A]/18"
        />

        {/* Tracé SVG serpentin en S animé au scroll (desktop uniquement) */}
        {layout.width > 0 && layout.pathD && (
          <svg
            aria-hidden="true"
            data-testid="heritage-serpentine-svg"
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            width={layout.width}
            height={layout.height}
            fill="none"
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
          >
            {/* Piste guide discrète en pointillés */}
            <path
              d={layout.pathD}
              stroke="#14181A"
              strokeOpacity="0.16"
              strokeWidth="2.5"
              strokeDasharray="7 9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Halo émeraude subtil le long de la progression */}
            <path
              ref={haloPathRef}
              d={layout.pathD}
              pathLength={PATH_LENGTH}
              stroke="#00743A"
              strokeOpacity="0.14"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: PATH_LENGTH,
                strokeDashoffset: reducedMotion ? 0 : PATH_LENGTH,
              }}
            />

            {/* Tracé principal émeraude dessiné au défilement */}
            <path
              ref={progressPathRef}
              data-testid="heritage-serpentine-progress"
              d={layout.pathD}
              pathLength={PATH_LENGTH}
              stroke="#00743A"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: PATH_LENGTH,
                strokeDashoffset: reducedMotion ? 0 : PATH_LENGTH,
              }}
            />

            {/* Curseur mobile suivant l’extrémité du tracé */}
            {firstAnchor && (
              <g
                ref={headGroupRef}
                transform={`translate(${firstAnchor.topX.toFixed(1)}, ${firstAnchor.topY.toFixed(1)})`}
                style={{ opacity: reducedMotion ? 1 : 0.85 }}
              >
                <circle r="12" fill="#00743A" fillOpacity="0.18" />
                <circle
                  r="7"
                  fill="#0B2A1C"
                  stroke="#F6F3EC"
                  strokeWidth="2.5"
                />
                <circle r="2.5" fill="#F7D97E" />
              </g>
            )}
          </svg>
        )}

        {/* Étapes alternées gauche / droite sur desktop */}
        <ol className="relative z-10 space-y-6 lg:space-y-36 lg:py-8">
          {milestones.map((item, idx) => {
            const side = getMilestoneSide(idx);
            const isActive = idx === activeIndex;
            const isReached = reducedMotion || idx <= reachedMaxIndex;
            const stepLabel = String(idx + 1).padStart(2, '0');

            const cardTranslate = reducedMotion
              ? 'translate-y-0 translate-x-0'
              : isReached
                ? 'lg:translate-y-0 lg:translate-x-0'
                : side === 'left'
                  ? 'lg:translate-y-4 lg:-translate-x-2'
                  : 'lg:translate-y-4 lg:translate-x-2';

            return (
              <li
                key={item.id}
                ref={(el) => {
                  rowRefs.current[idx] = el as HTMLDivElement | null;
                }}
                className="relative lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center"
              >
                {/* Pastille mobile alignée sur le rail gauche */}
                <span
                  aria-hidden="true"
                  className={`lg:hidden absolute -left-[30px] top-6 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center transition-colors ${
                    isActive
                      ? 'bg-[#0B2A1C] border-[#F7D97E]'
                      : isReached
                        ? 'bg-[#00743A] border-[#F6F3EC]'
                        : 'bg-[#F6F3EC] border-[#14181A]/30'
                  }`}
                />

                {/* Emplacement fixe mesuré pour le tracé SVG (évite le décalage des transforms) */}
                <div
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={
                    side === 'left'
                      ? 'lg:col-span-5 lg:col-start-1'
                      : 'lg:col-span-5 lg:col-start-8'
                  }
                >
                  {/* Carte étape (alterne gauche / droite sur desktop) */}
                  <article
                    data-testid={`heritage-card-${item.id}`}
                    data-side={side}
                    data-active={isActive ? 'true' : 'false'}
                    data-reached={isReached ? 'true' : 'false'}
                    className={`relative bg-white rounded-sm p-5 sm:p-6 lg:p-7 flex flex-col justify-between transition-[opacity,transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'border border-[#00743A]/55 shadow-[0_18px_40px_-20px_rgba(11,42,28,0.28)] opacity-100'
                        : isReached
                          ? 'border border-[#14181A]/16 shadow-[0_10px_28px_-22px_rgba(11,42,28,0.2)] opacity-100'
                          : 'border border-[#14181A]/12 lg:opacity-78'
                    } ${cardTranslate}`}
                  >
                    {/* Médaillon d’ancrage supérieur sur desktop (relié au ruban en S) */}
                    <span
                      aria-hidden="true"
                      className={`hidden lg:flex absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 items-center justify-center text-[11px] font-semibold tabular-nums transition-colors duration-300 ${
                        isActive
                          ? 'bg-[#0B2A1C] border-[#F7D97E] text-[#F7D97E]'
                          : isReached
                            ? 'bg-[#00743A] border-[#F6F3EC] text-[#F6F3EC]'
                            : 'bg-[#F6F3EC] border-[#14181A]/25 text-[#4A524E]'
                      }`}
                    >
                      {stepLabel}
                    </span>

                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#14181A]/10">
                        <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#B5121B] tabular-nums">
                          {item.dateLabel}
                        </span>
                        <span className="text-[12.5px] text-[#4A524E] text-right">
                          {item.location}
                        </span>
                      </div>

                      <h4 className="mt-3.5 font-display text-[22px] lg:text-[26px] leading-[1.18] text-[#14181A] [text-wrap:balance]">
                        {item.title}
                      </h4>

                      <p className="mt-2.5 text-[14.5px] lg:text-[15.5px] leading-[1.6] text-[#4A524E]">
                        {item.summary}
                      </p>
                    </div>

                    <p className="mt-4 pt-3 border-t border-[#14181A]/10 text-[13.5px] font-medium text-[#00743A] tabular-nums">
                      {item.highlight}
                    </p>
                  </article>
                </div>

                {/* Repère éditorial en vis-à-vis dans la colonne opposée (desktop uniquement) */}
                <div
                  className={`hidden lg:flex flex-col justify-center px-4 transition-opacity duration-500 ${
                    side === 'left'
                      ? 'lg:col-span-5 lg:col-start-8 lg:items-start lg:text-left'
                      : 'lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:items-end lg:text-right'
                  } ${isActive ? 'opacity-100' : isReached ? 'opacity-90' : 'opacity-65'}`}
                >
                  <p className="text-[12px] font-semibold uppercase tracking-[0.09em] text-[#00743A]">
                    Étape {stepLabel} · {item.epochLabel}
                  </p>
                  <p
                    className={`mt-1.5 font-display text-[clamp(2.4rem,3.6vw,3.4rem)] leading-none tabular-nums transition-colors duration-300 ${
                      isActive ? 'text-[#0B2A1C]' : 'text-[#14181A]'
                    }`}
                  >
                    {item.year}
                  </p>
                  <p className="mt-2.5 text-[15px] leading-[1.5] text-[#4A524E] max-w-[34ch]">
                    {item.highlight}
                  </p>
                  <span
                    aria-hidden="true"
                    className={`mt-4 h-px transition-[width,background-color] duration-500 ${
                      isActive
                        ? 'w-20 bg-[#00743A]'
                        : 'w-12 bg-[#14181A]/20'
                    }`}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};
