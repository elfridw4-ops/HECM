import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Clock,
  Copy,
  FileText,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { FORMATIONS_CATALOG, FormationTrack } from '../data/formationsCatalog';
import {
  ALL_FORMATIONS_CYCLE,
  ALL_FORMATIONS_DOMAIN,
  buildFormationsUrl,
  filterFormationsCatalog,
  getAdjacentFormations,
  getFormationCycles,
  getFormationDomains,
} from '../utils/formationsRouter';

interface FormationsPageProps {
  mode: 'index' | 'detail';
  activeCycle?: string;
  activeDomain?: string;
  slug?: string;
  onNavigate: (url: string) => void;
  onOpenEnrol: (defaultCycle?: 'licence' | 'master' | 'toutes') => void;
  onOpenAdviser: () => void;
  reducedMotion: boolean;
}

const TrackFigureImage: React.FC<{
  track: FormationTrack;
  priority?: boolean;
  className?: string;
}> = ({ track, priority = false, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={track.altText}
        className={`w-full h-full bg-[#0B2A1C] text-[#F6F3EC] p-6 flex flex-col justify-between ${className}`}
      >
        <span className="text-[12px] tracking-[0.08em] uppercase text-[#F6F3EC]/70">
          {track.code} · {track.cycle}
        </span>
        <span className="font-display text-[28px] leading-tight">
          {track.title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={track.imageSrc}
      alt={track.altText}
      width={1200}
      height={800}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover object-center ${className}`}
    />
  );
};

function isPlainLeftClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0;
}

export const FormationsPage: React.FC<FormationsPageProps> = ({
  mode,
  activeCycle = ALL_FORMATIONS_CYCLE,
  activeDomain = ALL_FORMATIONS_DOMAIN,
  slug,
  onNavigate,
  onOpenEnrol,
  onOpenAdviser,
  reducedMotion,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string
  ) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    onNavigate(url);
  };

  useEffect(() => {
    if (mode !== 'detail' || reducedMotion) {
      setReadingProgress(0);
      return;
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadingProgress(0);
        return;
      }
      setReadingProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mode, slug, reducedMotion]);

  useEffect(() => {
    setCopiedUrl(false);
  }, [mode, slug]);

  // ==================== VIEW 1: ACADEMIC DIRECTORY (/formations) ====================
  if (mode === 'index') {
    const cycles = getFormationCycles(FORMATIONS_CATALOG);
    const domains = getFormationDomains(FORMATIONS_CATALOG);
    const filtered = filterFormationsCatalog(
      FORMATIONS_CATALOG,
      activeCycle,
      activeDomain
    );

    return (
      <div className="bg-[#F6F3EC] text-[#14181A]">
        {/* Dark Vert Nuit Editorial Masthead */}
        <header className="bg-[#0B2A1C] text-[#F6F3EC] pt-[124px] pb-12 px-[4.4%] border-b border-[#F6F3EC]/14">
          <div className="max-w-[1320px] mx-auto">
            <nav aria-label="Fil d’Ariane" className="text-[14px] text-[#F6F3EC]/75">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a
                    href="/"
                    onClick={(e) => handleLinkClick(e, '/')}
                    className="hover:text-white underline-offset-4 hover:underline focus-ring-dark rounded-sm"
                  >
                    Accueil
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-[#F6F3EC] font-medium">
                  Formations & Filières
                </li>
              </ol>
            </nav>

            <p className="mt-6 text-[13px] font-medium uppercase tracking-[0.08em] text-[#00A54F]">
              HECM — Répertoire académique vérifié (MESRS / CAMES)
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.08] tracking-[-0.015em] text-[#F6F3EC] [text-wrap:balance]">
              Toutes les filières et parcours HECM
            </h1>
            <p className="mt-4 text-[18px] leading-[1.6] text-[#F6F3EC]/85 max-w-[64ch]">
              Explorez nos 13 Licences professionnelles, 7 spécialités de Master, la mobilité internationale 1‑2‑1 Chine et la formation à distance sur{' '}
              <span translate="no">hecm-elearning.net</span>.
            </p>

            {/* Primary Cycle Filters */}
            <div
              role="group"
              aria-label="Filtrer par cycle d’études"
              className="mt-8 flex flex-wrap items-center gap-2"
            >
              {cycles.map((cycle) => {
                const count =
                  cycle === ALL_FORMATIONS_CYCLE
                    ? FORMATIONS_CATALOG.length
                    : FORMATIONS_CATALOG.filter((f) => f.cycle === cycle).length;
                const isActive = activeCycle === cycle;
                const nextUrl = buildFormationsUrl(undefined, cycle, activeDomain);
                return (
                  <button
                    key={cycle}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onNavigate(nextUrl)}
                    className={`px-4 py-2 min-h-[40px] text-[14px] font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-ring-dark ${
                      isActive
                        ? 'bg-[#F6F3EC] text-[#0B2A1C] font-semibold'
                        : 'bg-[#F6F3EC]/10 text-[#F6F3EC] hover:bg-[#F6F3EC]/20 border border-[#F6F3EC]/20'
                    }`}
                    style={{
                      transitionProperty: 'background-color, color, border-color',
                      transitionDuration: '180ms',
                    }}
                  >
                    <span>{cycle}</span>{' '}
                    <span className="tabular-nums opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Secondary Domain Filters */}
            <div
              role="group"
              aria-label="Filtrer par domaine académique"
              className="mt-4 pt-4 border-t border-[#F6F3EC]/14 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]"
            >
              <span className="text-[#F6F3EC]/70 text-[13px] uppercase tracking-[0.06em]">
                Domaine :
              </span>
              {domains.map((domain) => {
                const isDomainActive = activeDomain === domain;
                const nextUrl = buildFormationsUrl(undefined, activeCycle, domain);
                return (
                  <button
                    key={domain}
                    type="button"
                    aria-pressed={isDomainActive}
                    onClick={() => onNavigate(nextUrl)}
                    className={`py-1.5 min-h-[36px] underline-offset-4 cursor-pointer focus-ring-dark rounded-sm ${
                      isDomainActive
                        ? 'text-[#00A54F] font-semibold underline'
                        : 'text-[#F6F3EC]/80 hover:text-white hover:underline'
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Directory Broadsheet Grid */}
        <div className="py-16 lg:py-20 px-[4.4%]">
          <div className="max-w-[1320px] mx-auto">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#14181A]/12">
              <p className="text-[15px] text-[#4A524E] tabular-nums">
                <strong className="font-semibold text-[#14181A]">
                  {filtered.length}
                </strong>{' '}
                {filtered.length > 1 ? 'parcours affichés' : 'parcours affiché'}
                {activeCycle !== ALL_FORMATIONS_CYCLE ? ` · ${activeCycle}` : ''}
                {activeDomain !== ALL_FORMATIONS_DOMAIN
                  ? ` · ${activeDomain}`
                  : ''}
              </p>

              {(activeCycle !== ALL_FORMATIONS_CYCLE ||
                activeDomain !== ALL_FORMATIONS_DOMAIN) && (
                <button
                  type="button"
                  onClick={() => onNavigate('/formations')}
                  className="self-start sm:self-auto text-[14px] font-semibold text-[#00743A] hover:text-[#00552B] underline underline-offset-4 cursor-pointer focus-ring-light"
                >
                  Réinitialiser les filtres
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white border border-[#14181A]/14 rounded-sm p-8 lg:p-12 text-center max-w-xl mx-auto">
                <p className="font-display text-[28px] text-[#14181A]">
                  Aucune filière ne correspond à cette combinaison de filtres.
                </p>
                <p className="mt-3 text-[16px] text-[#4A524E]">
                  Réinitialisez la sélection pour parcourir l’ensemble des 22 parcours officiels HECM.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('/formations')}
                    className="btn-hecm bg-[#0B2A1C] text-[#F6F3EC] font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-light"
                  >
                    Afficher toutes les filières
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filtered.map((track, idx) => (
                  <article
                    key={track.slug}
                    className="group relative bg-white border border-[#14181A]/12 hover:border-[#00743A]/55 focus-within:border-[#00743A] rounded-sm overflow-hidden flex flex-col justify-between"
                    style={{
                      transitionProperty: 'border-color, transform',
                      transitionDuration: '200ms',
                    }}
                  >
                    <div>
                      <div className="aspect-[3/2] w-full overflow-hidden bg-[#0B2A1C]">
                        <TrackFigureImage
                          track={track}
                          priority={idx < 3}
                          className="transition-transform duration-300 group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
                        />
                      </div>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#4A524E]">
                          <span
                            translate="no"
                            className="font-semibold text-[#0B2A1C] tracking-[0.04em] tabular-nums"
                          >
                            {track.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#00743A] font-semibold">
                            {track.cycle}
                          </span>
                        </div>

                        <h2 className="mt-2.5 font-display text-[28px] leading-[1.15] tracking-[-0.01em] text-[#14181A]">
                          <a
                            href={buildFormationsUrl(track.slug)}
                            onClick={(e) =>
                              handleLinkClick(e, buildFormationsUrl(track.slug))
                            }
                            className="after:absolute after:inset-0 focus-ring-light rounded-sm outline-none"
                          >
                            {track.title}
                          </a>
                        </h2>

                        <p className="mt-3 text-[15px] leading-[1.6] text-[#4A524E]">
                          {track.excerpt}
                        </p>

                        <dl className="mt-5 pt-4 border-t border-[#14181A]/10 space-y-1.5 text-[14px]">
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#4A524E]">Durée</dt>
                            <dd className="font-medium text-[#14181A] text-right">
                              {track.duration}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#4A524E]">Domaine</dt>
                            <dd className="font-medium text-[#14181A] text-right">
                              {track.domain}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-[#14181A]/8 flex items-center justify-between gap-3">
                      <span className="text-[13px] text-[#4A524E]">
                        Dossier dès 35&nbsp;000&nbsp;F&nbsp;CFA
                      </span>
                      <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] group-hover:text-[#00552B]">
                        <span>Consulter la fiche</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Institutional Guidance Footer Strip */}
            <div className="mt-14 pt-8 border-t border-[#14181A]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-[14px] text-[#4A524E] max-w-[68ch]">
                Toutes les filières sont organisées selon l’architecture LMD (MESRS / CAMES), avec préparation au certificat numérique ICDL et stages appuyés par le réseau d’entreprises CCIB.
              </p>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] whitespace-nowrap focus-ring-light"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Retour à l’accueil HECM</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== VIEW 2: DEDICATED FILIÈRE PAGE (/formations/<slug>) ====================
  const track = FORMATIONS_CATALOG.find((t) => t.slug === slug) ?? null;

  if (!track) {
    return (
      <div className="bg-[#F6F3EC] text-[#14181A] pt-[124px] pb-24 px-[4.4%]">
        <div className="max-w-2xl mx-auto bg-white border border-[#14181A]/14 rounded-sm p-8 lg:p-12">
          <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#B5121B]">
            404 · Formations HECM
          </p>
          <h1 className="mt-2 font-display text-[36px] leading-[1.15] text-[#14181A]">
            Filière introuvable dans le répertoire
          </h1>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#4A524E]">
            La fiche demandée n’est plus active ou son adresse a été modifiée. Parcourez l’ensemble de nos 22 parcours officiels Licence, Master et Mobilité.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/formations"
              onClick={(e) => handleLinkClick(e, '/formations')}
              className="btn-hecm inline-flex items-center gap-2 bg-[#0B2A1C] text-[#F6F3EC] font-medium text-[15px] px-5 py-3 min-h-[44px] rounded focus-ring-light"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Toutes les filières</span>
            </a>
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-2 border border-[#14181A]/20 text-[#14181A] font-medium text-[15px] px-5 py-3 min-h-[44px] rounded hover:bg-[#F6F3EC] focus-ring-light"
            >
              <span>Retour à l’accueil</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  const { previous, next, related } = getAdjacentFormations(
    FORMATIONS_CATALOG,
    track.slug
  );

  const handleCopyShareUrl = async () => {
    const shareUrl = `${window.location.origin}${buildFormationsUrl(track.slug)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
    } catch {
      setCopiedUrl(true);
    }
  };

  return (
    <article className="bg-[#F6F3EC] text-[#14181A]">
      {/* Thin horizontal reading progress bar */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="fixed top-[88px] left-0 right-0 h-[3px] z-[95] bg-[#14181A]/8 pointer-events-none"
        >
          <div
            className="h-full bg-[#00A54F] origin-left"
            style={{ transform: `scaleX(${readingProgress})` }}
          />
        </div>
      )}

      {/* White Editorial Programme Masthead */}
      <header className="bg-white border-b border-[#14181A]/12 pt-[124px] pb-12 px-[4.4%]">
        <div className="max-w-[1140px] mx-auto">
          <nav aria-label="Fil d’Ariane" className="text-[14px] text-[#4A524E]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-[#00743A] underline-offset-4 hover:underline focus-ring-light rounded-sm"
                >
                  Accueil
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a
                  href="/formations"
                  onClick={(e) => handleLinkClick(e, '/formations')}
                  className="hover:text-[#00743A] underline-offset-4 hover:underline focus-ring-light rounded-sm"
                >
                  Formations
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li
                aria-current="page"
                className="text-[#14181A] font-medium truncate max-w-[34ch]"
              >
                {track.title}
              </li>
            </ol>
          </nav>

          {/* Unboxed typographic metadata strip */}
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] font-medium text-[#4A524E]">
            <span
              translate="no"
              className="font-semibold text-[#0B2A1C] tracking-[0.06em] uppercase text-[13px] tabular-nums"
            >
              {track.code}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={buildFormationsUrl(undefined, track.cycle)}
              onClick={(e) =>
                handleLinkClick(e, buildFormationsUrl(undefined, track.cycle))
              }
              className="text-[#00743A] hover:text-[#00552B] font-semibold uppercase tracking-[0.06em] text-[13px] focus-ring-light rounded-sm"
            >
              {track.cycle}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={buildFormationsUrl(undefined, ALL_FORMATIONS_CYCLE, track.domain)}
              onClick={(e) =>
                handleLinkClick(
                  e,
                  buildFormationsUrl(undefined, ALL_FORMATIONS_CYCLE, track.domain)
                )
              }
              className="hover:text-[#00743A] focus-ring-light rounded-sm"
            >
              {track.domain}
            </a>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{track.duration}</span>
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.09] tracking-[-0.015em] text-[#14181A] max-w-[26ch] [text-wrap:balance]">
            {track.title}
          </h1>

          <p className="mt-5 text-[20px] leading-[1.55] text-[#4A524E] max-w-[64ch]">
            {track.excerpt}
          </p>

          <p className="mt-5 text-[14px] font-medium text-[#14181A]">
            {track.accreditation}
            <span aria-hidden="true" className="mx-2 text-[#4A524E]">
              ·
            </span>
            <span className="text-[#4A524E] font-normal">{track.sourceLabel}</span>
          </p>
        </div>
      </header>

      {/* Main Content + Sticky Margin Sidebar */}
      <div className="py-12 lg:py-16 px-[4.4%]">
        <div className="max-w-[1140px] mx-auto">
          <figure className="bg-white border border-[#14181A]/12 rounded-sm overflow-hidden">
            <div className="aspect-[16/10] sm:aspect-[3/2] max-h-[600px] w-full overflow-hidden bg-[#0B2A1C]">
              <TrackFigureImage track={track} priority />
            </div>
            <figcaption className="px-5 py-3.5 text-[15px] leading-[1.5] text-[#4A524E] border-t border-[#14181A]/10">
              {track.imageCaption}
            </figcaption>
          </figure>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 8-col Academic Specification */}
            <div className="lg:col-span-8 max-w-[68ch] space-y-10">
              {/* Narrative Overview */}
              <section aria-labelledby="filiere-overview-heading" className="space-y-5">
                <h2
                  id="filiere-overview-heading"
                  className="font-display text-[28px] leading-[1.18] text-[#14181A]"
                >
                  Objectifs & présentation du parcours
                </h2>
                {track.overview.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`text-[18px] leading-[1.76] text-[#14181A] ${
                      idx === 0
                        ? 'first-letter:font-display first-letter:text-[3.3rem] first-letter:leading-[0.84] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#00743A]'
                        : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </section>

              {/* Curriculum Pillars */}
              <section aria-labelledby="filiere-syllabus-heading">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-5 h-5 text-[#00743A]" aria-hidden="true" />
                  <h2
                    id="filiere-syllabus-heading"
                    className="font-display text-[28px] leading-[1.18] text-[#14181A]"
                  >
                    Grands axes de formation
                  </h2>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4">
                  {track.curriculumPillars.map((pillar, idx) => (
                    <div
                      key={pillar.title}
                      className="bg-white border border-[#14181A]/12 rounded-sm p-6"
                    >
                      <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00743A] tabular-nums">
                        Axe 0{idx + 1}
                      </p>
                      <h3 className="mt-1 font-medium text-[20px] leading-[1.25] text-[#14181A]">
                        {pillar.title}
                      </h3>
                      <ul className="mt-3 space-y-2 text-[15px] leading-[1.6] text-[#4A524E]">
                        {pillar.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00743A] shrink-0"
                            />
                            <span className="text-[#14181A]">{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Career Outcomes */}
              <section
                aria-labelledby="filiere-outcomes-heading"
                className="bg-white border border-[#14181A]/14 rounded-sm p-6 sm:p-7"
              >
                <div className="flex items-center gap-2.5">
                  <Briefcase className="w-5 h-5 text-[#00743A]" aria-hidden="true" />
                  <h2
                    id="filiere-outcomes-heading"
                    className="font-display text-[28px] leading-[1.16] text-[#14181A]"
                  >
                    Débouchés professionnels & poursuites
                  </h2>
                </div>
                <ul className="mt-4 space-y-3 text-[16px] leading-[1.6] text-[#14181A]">
                  {track.debouches.map((role) => (
                    <li key={role} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#00743A] shrink-0"
                      />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Required Documents Checklist */}
              <section
                aria-labelledby="filiere-dossier-heading"
                className="bg-white border border-[#14181A]/14 rounded-sm p-6 sm:p-7"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-[#B5121B]" aria-hidden="true" />
                  <h2
                    id="filiere-dossier-heading"
                    className="font-display text-[28px] leading-[1.16] text-[#14181A]"
                  >
                    Constitution du dossier d’admission
                  </h2>
                </div>
                <ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-[#14181A]">
                  {track.requiredDocuments.map((doc) => (
                    <li key={doc} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#B5121B] shrink-0"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Previous / Next Filière Links */}
              <nav
                aria-label="Navigation entre les filières"
                className="pt-8 border-t border-[#14181A]/14 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {previous ? (
                  <a
                    href={buildFormationsUrl(previous.slug)}
                    onClick={(e) =>
                      handleLinkClick(e, buildFormationsUrl(previous.slug))
                    }
                    className="group bg-white border border-[#14181A]/12 hover:border-[#00743A]/45 rounded-sm p-5 focus-ring-light"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.06em] text-[#4A524E]">
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Filière précédente · {previous.code}</span>
                    </span>
                    <span className="mt-2 block font-medium text-[18px] leading-snug text-[#14181A] group-hover:text-[#00743A]">
                      {previous.title}
                    </span>
                  </a>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {next && (
                  <a
                    href={buildFormationsUrl(next.slug)}
                    onClick={(e) =>
                      handleLinkClick(e, buildFormationsUrl(next.slug))
                    }
                    className="group bg-white border border-[#14181A]/12 hover:border-[#00743A]/45 rounded-sm p-5 sm:text-right focus-ring-light"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.06em] text-[#4A524E]">
                      <span>Filière suivante · {next.code}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="mt-2 block font-medium text-[18px] leading-snug text-[#14181A] group-hover:text-[#00743A]">
                      {next.title}
                    </span>
                  </a>
                )}
              </nav>
            </div>

            {/* Right Sticky Margin Rail */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[116px]">
              {/* Fiche Technique */}
              <div className="bg-white border border-[#14181A]/12 rounded-sm p-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
                  Repères clés · {track.code}
                </p>
                <dl className="mt-4 divide-y divide-[#14181A]/10 text-[14px]">
                  <div className="py-3 first:pt-0">
                    <dt className="text-[#4A524E] flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Niveau d’accès</span>
                    </dt>
                    <dd className="mt-1 font-medium text-[#14181A]">
                      {track.prerequisites}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-[#4A524E] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Rythme & modalités</span>
                    </dt>
                    <dd className="mt-1 font-medium text-[#14181A]">
                      {track.schedule}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-[#4A524E] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Campus concernés</span>
                    </dt>
                    <dd className="mt-1 font-medium text-[#14181A]">
                      {track.campusesNote}
                    </dd>
                  </div>
                  <div className="py-3 last:pb-0">
                    <dt className="text-[#4A524E] flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Frais & scolarité</span>
                    </dt>
                    <dd className="mt-1 font-medium text-[#14181A]">
                      {track.tuitionSummary}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Direct Admission CTA */}
              <div className="bg-[#0B2A1C] text-[#F6F3EC] rounded-sm p-6 space-y-4">
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#00A54F]">
                  Candidature en ligne
                </p>
                <h2 className="font-display text-[28px] leading-[1.15] text-[#F6F3EC]">
                  S’inscrire ({track.code})
                </h2>
                <p className="text-[15px] leading-[1.55] text-[#F6F3EC]/82">
                  Déposez votre pré-inscription en moins de deux minutes ou contactez nos conseillers au +229 01 21 32 48 89.
                </p>
                <div className="pt-1 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenEnrol(track.enrolCycleId)}
                    className="btn-hecm w-full bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[15px] px-5 py-3 min-h-[44px] rounded cursor-pointer focus-ring-dark"
                  >
                    Pré-inscription ({track.code})
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAdviser}
                    className="w-full border border-[#F6F3EC]/35 text-[#F6F3EC] hover:bg-[#F6F3EC]/10 font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-dark"
                  >
                    Parler à un conseiller
                  </button>
                </div>
                <div className="pt-2 border-t border-[#F6F3EC]/14 text-[13px]">
                  <a
                    href="https://hecm.inscription.africawebstudent.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F6F3EC]/85 hover:text-white underline underline-offset-4 focus-ring-dark"
                  >
                    Portail officiel d’inscription ↗
                  </a>
                </div>
              </div>

              {/* Share Card */}
              <div className="bg-white border border-[#14181A]/12 rounded-sm p-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#4A524E]">
                  Partager cette fiche
                </p>
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="mt-3 w-full inline-flex items-center justify-center gap-2 border border-[#14181A]/20 hover:border-[#00743A] bg-[#F6F3EC] hover:bg-white text-[#14181A] font-medium text-[15px] px-4 py-2.5 min-h-[44px] rounded-sm cursor-pointer focus-ring-light"
                  style={{
                    transitionProperty: 'background-color, border-color',
                    transitionDuration: '180ms',
                  }}
                >
                  {copiedUrl ? (
                    <>
                      <Check className="w-4 h-4 text-[#00743A]" aria-hidden="true" />
                      <span className="text-[#00743A] font-semibold">
                        Lien copié dans le presse-papiers
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copier le lien de la filière</span>
                    </>
                  )}
                </button>
                <div className="sr-only" aria-live="polite">
                  {copiedUrl ? 'Lien de la filière copié.' : ''}
                </div>
              </div>

              <div>
                <a
                  href="/formations"
                  onClick={(e) => handleLinkClick(e, '/formations')}
                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] py-2 focus-ring-light"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Voir toutes les filières ({FORMATIONS_CATALOG.length})</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Related Filières Band */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-formations-heading"
          className="bg-white border-t border-[#14181A]/12 py-16 px-[4.4%]"
        >
          <div className="max-w-[1140px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2
                id="related-formations-heading"
                className="font-display text-[30px] leading-[1.15] text-[#14181A]"
              >
                Autres parcours dans le même champ
              </h2>
              <a
                href="/formations"
                onClick={(e) => handleLinkClick(e, '/formations')}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] py-1 focus-ring-light"
              >
                <span>Tout le catalogue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <article
                  key={rel.slug}
                  className="group relative bg-[#F6F3EC] border border-[#14181A]/12 rounded-sm overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[3/2] w-full overflow-hidden bg-[#0B2A1C]">
                      <TrackFigureImage
                        track={rel}
                        className="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-[13px] font-medium text-[#4A524E]">
                        <span translate="no" className="font-semibold text-[#0B2A1C]">
                          {rel.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{rel.cycle}</span>
                      </div>
                      <h3 className="mt-2 font-medium text-[19px] leading-[1.25] text-[#14181A]">
                        <a
                          href={buildFormationsUrl(rel.slug)}
                          onClick={(e) =>
                            handleLinkClick(e, buildFormationsUrl(rel.slug))
                          }
                          className="after:absolute after:inset-0 focus-ring-light rounded-sm outline-none"
                        >
                          {rel.title}
                        </a>
                      </h3>
                    </div>
                  </div>

                  <div className="px-5 pb-5 inline-flex items-center gap-2 text-[14px] font-semibold text-[#00743A] group-hover:text-[#00552B]">
                    <span>Consulter la fiche</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
};
