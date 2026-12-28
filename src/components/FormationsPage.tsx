import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Clock,
  FileText,
  GraduationCap,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { FORMATIONS_CATALOG, FormationTrack } from '../data/formationsCatalog';
import { getVerifiedTrackEnrichment } from '../data/formationVerificationAddenda';
import { getCompactTrackCardPriceLabel } from '../data/tuitionSchedule';
import {
  ALL_FORMATIONS_CYCLE,
  ALL_FORMATIONS_DOMAIN,
  buildFormationsUrl,
  getAdjacentFormations,
  getCatalogBreakdown,
  getFormationCycles,
  getFormationDomains,
  searchFormationsCatalog,
} from '../utils/formationsRouter';
import { ShareCard } from './ShareCard';

interface FormationsPageProps {
  mode: 'index' | 'detail';
  activeCycle?: string;
  activeDomain?: string;
  slug?: string;
  onNavigate: (
    url: string,
    options?: { preserveScroll?: boolean; replace?: boolean }
  ) => void;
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
  const [readingProgress, setReadingProgress] = useState(0);
  const [searchQuery, setSearchQuery] = useState(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q')?.trim() ?? '';
  });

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
    if (mode !== 'index' || typeof window === 'undefined') return;
    const urlQuery = new URLSearchParams(window.location.search).get('q')?.trim() ?? '';
    if (urlQuery) {
      setSearchQuery(urlQuery);
    }
  }, [mode, activeCycle, activeDomain]);

  // ==================== VUE 1 : RÉPERTOIRE DES FORMATIONS (/formations) ====================
  if (mode === 'index') {
    const cycles = getFormationCycles(FORMATIONS_CATALOG);
    const domains = getFormationDomains(FORMATIONS_CATALOG);
    const filtered = searchFormationsCatalog(
      FORMATIONS_CATALOG,
      activeCycle,
      activeDomain,
      searchQuery
    );
    const { licenceCount, masterCount, specialCount } =
      getCatalogBreakdown(FORMATIONS_CATALOG);
    const filteredBreakdown = getCatalogBreakdown(filtered);
    const hasActiveFilters =
      activeCycle !== ALL_FORMATIONS_CYCLE ||
      activeDomain !== ALL_FORMATIONS_DOMAIN ||
      searchQuery.trim().length > 0;

    return (
      <div className="bg-[#F6F3EC] text-[#14181A]">
        {/* Bannière héro pleine largeur sur Vert Nuit */}
        <header className="relative bg-[#0B2A1C] text-[#F6F3EC] pt-[124px] pb-14 lg:pb-16 px-[4.4%] overflow-hidden">
          <img
            src="/assets/campus/abomey-calavi.jpg"
            alt="Façade architecturale du campus HECM Abomey-Calavi"
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[50%_35%] opacity-42"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(11,42,28,0.95) 0%, rgba(11,42,28,0.82) 52%, rgba(11,42,28,0.58) 100%)',
            }}
          />

          <div className="relative max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-8">
              <nav aria-label="Fil d’Ariane" className="text-[14px] text-[#F6F3EC]/82">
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

              <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00A54F]">
                HECM — Répertoire académique (MESRS / CAMES)
              </p>
              <h1 className="mt-2 font-display text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[1.06] tracking-[-0.015em] text-[#F6F3EC] [text-wrap:balance]">
                <span className="block">Toutes les filières,</span>{' '}
                <span className="block italic">un choix clair.</span>
              </h1>
              <p className="mt-4 text-[17px] lg:text-[18px] leading-[1.6] text-[#F6F3EC]/88 max-w-[60ch]">
                Explorez nos {licenceCount} Licences professionnelles (BAC+3) et nos {masterCount} spécialités de Master (BAC+5) qui en prolongent l’expertise, ainsi que la mobilité 1‑2‑1 Chine et le e-learning sur{' '}
                <span translate="no">hecm-elearning.net</span>.
              </p>
            </div>

            {/* Bandeau des chiffres clés académiques par cycle distinct */}
            <dl className="lg:col-span-4 grid grid-cols-3 gap-4 pt-5 lg:pt-0 lg:border-l lg:border-[#F6F3EC]/22 lg:pl-8 border-t border-[#F6F3EC]/20 lg:border-t-0">
              <div>
                <dt className="text-[12px] uppercase tracking-[0.07em] text-[#F6F3EC]/75">
                  Licences
                </dt>
                <dd className="mt-1 font-display text-[36px] leading-none text-[#F6F3EC] tabular-nums">
                  {licenceCount}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] uppercase tracking-[0.07em] text-[#F6F3EC]/75">
                  Masters
                </dt>
                <dd className="mt-1 font-display text-[36px] leading-none text-[#F6F3EC] tabular-nums">
                  {masterCount}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] uppercase tracking-[0.07em] text-[#F6F3EC]/75">
                  Dispositifs
                </dt>
                <dd className="mt-1 font-display text-[36px] leading-none text-[#F6F3EC] tabular-nums">
                  {specialCount}
                </dd>
              </div>
            </dl>
          </div>
        </header>

        {/* Navigateur académique et répertoire en deux colonnes */}
        <div className="max-w-[1320px] mx-auto px-[4.4%] py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Colonne gauche : recherche instantanée et menu vertical des cycles */}
          <aside
            aria-label="Filtrer les formations"
            className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-[104px] space-y-6"
          >
            {/* Champ de recherche */}
            <div className="bg-white border border-[#14181A]/14 rounded-sm p-4">
              <label
                htmlFor="formations-search"
                className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4A524E]"
              >
                Rechercher une filière
              </label>
              <div className="mt-2 relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A524E]"
                  aria-hidden="true"
                />
                <input
                  id="formations-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Code, métier, filière…"
                  className="w-full pl-9 pr-9 py-2.5 min-h-[44px] text-[15px] text-[#14181A] bg-[#F6F3EC]/65 border border-[#14181A]/18 rounded-sm placeholder:text-[#4A524E]/75 focus:outline-none focus:border-[#00743A] [&::-webkit-search-cancel-button]:appearance-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Effacer la recherche"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#4A524E] hover:text-[#14181A] cursor-pointer focus-ring-light rounded-sm"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Sélecteur vertical des cycles */}
            <div
              role="group"
              aria-label="Filtrer par cycle d’études"
              className="bg-white border border-[#14181A]/14 rounded-sm overflow-hidden"
            >
              <p className="px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4A524E] border-b border-[#14181A]/10 bg-[#F6F3EC]/60">
                Cycles & parcours
              </p>
              <div className="divide-y divide-[#14181A]/10">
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
                      onClick={() => onNavigate(nextUrl, { preserveScroll: true })}
                      className={`w-full px-4 py-3.5 min-h-[48px] flex items-center justify-between gap-3 text-left text-[15px] cursor-pointer focus-ring-light transition-colors ${
                        isActive
                          ? 'bg-[#00743A] text-white font-semibold'
                          : 'bg-white text-[#14181A] hover:bg-[#F6F3EC] font-medium'
                      }`}
                    >
                      <span className="truncate">{cycle}</span>
                      <span className="inline-flex items-center gap-2 shrink-0">
                        <span
                          className={`text-[13px] tabular-nums ${
                            isActive ? 'text-white/88' : 'text-[#4A524E]'
                          }`}
                        >
                          {count}
                        </span>
                        <ArrowRight
                          className={`w-4 h-4 ${
                            isActive ? 'text-white' : 'text-[#4A524E]/60'
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Carte secondaire d’orientation rapide */}
            <div className="bg-white border border-[#14181A]/14 rounded-sm p-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                Besoin d’un avis ?
              </p>
              <p className="mt-2 text-[15px] leading-[1.55] text-[#4A524E]">
                Nos conseillers vous aident à choisir la filière adaptée à votre série de Bac ou à votre projet de Master.
              </p>
              <button
                type="button"
                onClick={onOpenAdviser}
                className="mt-4 w-full btn-hecm border border-[#00743A] text-[#00743A] hover:bg-[#00552B] hover:border-[#00552B] hover:text-white font-semibold text-[14px] px-4 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-light"
              >
                Parler à un conseiller
              </button>
            </div>
          </aside>

          {/* Colonne droite : bandeau Vert Nuit des domaines et grille des filières */}
          <div className="lg:col-span-8 xl:col-span-9 min-w-0">
            {/* Bloc éditorial Vert Nuit des domaines académiques */}
            <section
              aria-labelledby="domains-panel-heading"
              className="bg-[#0B2A1C] text-[#F6F3EC] rounded-sm p-6 sm:p-8 mb-8 border border-[#0B2A1C]"
            >
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A54F]">
                    Exigence & employabilité
                  </p>
                  <h2
                    id="domains-panel-heading"
                    className="mt-1.5 font-display text-[30px] sm:text-[34px] leading-[1.1] text-[#F6F3EC]"
                  >
                    Filtrer par domaine académique
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-[14px]">
                  <a
                    href="/international"
                    onClick={(e) => handleLinkClick(e, '/international')}
                    className="inline-flex items-center gap-1.5 text-[#F6F3EC]/90 hover:text-white underline underline-offset-4 focus-ring-dark rounded-sm"
                  >
                    <span>Mobilité 1‑2‑1 Chine</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="/admissions"
                    onClick={(e) => handleLinkClick(e, '/admissions')}
                    className="inline-flex items-center gap-1.5 text-[#F6F3EC]/90 hover:text-white underline underline-offset-4 focus-ring-dark rounded-sm"
                  >
                    <span>Admissions & frais</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div
                role="group"
                aria-label="Filtrer par domaine académique"
                className="mt-6 pt-5 border-t border-[#F6F3EC]/16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5"
              >
                {domains.map((domain) => {
                  const isDomainActive = activeDomain === domain;
                  const nextUrl = buildFormationsUrl(undefined, activeCycle, domain);
                  return (
                    <button
                      key={domain}
                      type="button"
                      aria-pressed={isDomainActive}
                      onClick={() => onNavigate(nextUrl, { preserveScroll: true })}
                      className={`text-left py-2 min-h-[38px] text-[15px] underline-offset-4 cursor-pointer focus-ring-dark rounded-sm flex items-center justify-between gap-2 ${
                        isDomainActive
                          ? 'text-[#00A54F] font-semibold underline'
                          : 'text-[#F6F3EC]/85 hover:text-white hover:underline'
                      }`}
                    >
                      <span className="truncate">{domain}</span>
                      {isDomainActive && (
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Barre du compteur de résultats et réinitialisation */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#14181A]/12">
              <p className="text-[15px] text-[#4A524E] tabular-nums">
                <strong className="font-semibold text-[#14181A]">
                  {filtered.length}
                </strong>{' '}
                {filtered.length > 1 ? 'fiches affichées' : 'fiche affichée'}
                {!hasActiveFilters
                  ? ` (${filteredBreakdown.licenceCount} Licences · ${filteredBreakdown.masterCount} spécialités Master · ${filteredBreakdown.specialCount} dispositifs)`
                  : ''}
                {activeCycle !== ALL_FORMATIONS_CYCLE ? ` · ${activeCycle}` : ''}
                {activeDomain !== ALL_FORMATIONS_DOMAIN
                  ? ` · ${activeDomain}`
                  : ''}
                {searchQuery.trim() ? ` · « ${searchQuery.trim()} »` : ''}
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    onNavigate('/formations', { preserveScroll: true });
                  }}
                  className="self-start sm:self-auto text-[14px] font-semibold text-[#00743A] hover:text-[#00552B] underline underline-offset-4 cursor-pointer focus-ring-light"
                >
                  Réinitialiser les filtres
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white border border-[#14181A]/14 rounded-sm p-8 lg:p-12 text-center max-w-xl mx-auto">
                <p className="font-display text-[28px] text-[#14181A]">
                  Aucune filière ne correspond à cette recherche.
                </p>
                <p className="mt-3 text-[16px] text-[#4A524E]">
                  Effacez le mot-clé ou réinitialisez les filtres pour parcourir les {licenceCount} Licences, {masterCount} Masters et {specialCount} dispositifs officiels HECM.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      onNavigate('/formations', { preserveScroll: true });
                    }}
                    className="btn-hecm bg-[#0B2A1C] text-[#F6F3EC] font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-light"
                  >
                    Afficher toutes les filières
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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

                      <div className="p-5">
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

                        <h2 className="mt-2 font-display text-[28px] leading-[1.14] tracking-[-0.01em] text-[#14181A]">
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

                        <p className="mt-2.5 text-[15px] leading-[1.55] text-[#4A524E]">
                          {track.excerpt}
                        </p>

                        <dl className="mt-4 pt-3.5 border-t border-[#14181A]/10 space-y-1.5 text-[14px]">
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

                    <div className="px-5 pb-5 pt-3 border-t border-[#14181A]/8 flex items-center justify-between gap-3">
                      <span className="text-[13px] font-medium text-[#4A524E] tabular-nums">
                        {getCompactTrackCardPriceLabel({
                          slug: track.slug,
                          cycle: track.cycle,
                          category: track.tuitionCategory,
                        })}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#00743A] group-hover:text-[#00552B]">
                        <span>Consulter</span>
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

            {/* Bandeau institutionnel d’accompagnement */}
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

  // ==================== VUE 2 : FICHE DÉTAILLÉE FILIÈRE (/formations/<slug>) ====================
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
            La fiche demandée n’est plus active ou son adresse a été modifiée. Parcourez l’ensemble de nos Licences, spécialités de Master et dispositifs de mobilité.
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
  const verifiedEnrichment = getVerifiedTrackEnrichment(track);
  const bridgeTracks = verifiedEnrichment.nextTrackSlugs
    .map((targetSlug) => FORMATIONS_CATALOG.find((t) => t.slug === targetSlug))
    .filter((t): t is FormationTrack => Boolean(t));
  const shareOrigin =
    typeof window !== 'undefined' ? window.location.origin : '';
  const trackShareUrl = `${shareOrigin}${buildFormationsUrl(track.slug)}`;

  return (
    <article className="bg-[#F6F3EC] text-[#14181A]">
      {/* Fine barre horizontale de progression de lecture */}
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

      {/* En-tête éditorial clair de la fiche programme */}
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

          {/* Bandeau typographique épuré des métadonnées */}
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

      {/* Contenu principal et barre latérale fixe */}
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
            {/* Spécification académique gauche (8 colonnes) */}
            <div className="lg:col-span-8 max-w-[68ch] space-y-10">
              {/* Présentation générale */}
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

              {/* Piliers du programme */}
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

                {/* Cadence annuelle et découpage semestriel vérifiés */}
                <div className="mt-6 bg-[#0B2A1C] text-[#F6F3EC] rounded-sm p-6 sm:p-7 border border-[#0B2A1C]">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-4 border-b border-[#F6F3EC]/16">
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A54F]">
                        Organisation annuelle &amp; semestres
                      </p>
                      <h3 className="mt-1 font-display text-[24px] leading-[1.2] text-[#F6F3EC]">
                        {verifiedEnrichment.semesterOrganization.headline}
                      </h3>
                    </div>
                    <p className="text-[13px] font-medium text-[#F6F3EC]/80 tabular-nums">
                      {verifiedEnrichment.semesterOrganization.creditSummary}
                    </p>
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.6] text-[#F6F3EC]/88">
                    {verifiedEnrichment.semesterOrganization.summary}
                  </p>

                  <dl className="mt-5 divide-y divide-[#F6F3EC]/14 border-t border-[#F6F3EC]/14">
                    {verifiedEnrichment.semesterOrganization.years.map((yr) => (
                      <div
                        key={yr.yearLabel}
                        className="py-3.5 first:pt-3.5 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                      >
                        <div className="sm:col-span-4">
                          <dt className="font-semibold text-[15px] text-[#F6F3EC]">
                            {yr.yearLabel}
                          </dt>
                          <p className="text-[13px] text-[#00A54F] font-medium mt-0.5">
                            {yr.semestersLabel}
                          </p>
                        </div>
                        <dd className="sm:col-span-8 text-[14px] leading-[1.55] text-[#F6F3EC]/84">
                          {yr.summary}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>

              {/* Débouchés professionnels */}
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

              {/* Stages, soutenance et passerelles académiques vérifiés */}
              <section
                aria-labelledby="filiere-stage-bridges-heading"
                className="bg-white border border-[#14181A]/14 rounded-sm p-6 sm:p-7 space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-[#00743A]" aria-hidden="true" />
                  <h2
                    id="filiere-stage-bridges-heading"
                    className="font-display text-[28px] leading-[1.16] text-[#14181A]"
                  >
                    Stage, soutenance &amp; passerelles
                  </h2>
                </div>

                <dl className="divide-y divide-[#14181A]/10 text-[15px] leading-[1.6]">
                  <div className="pb-4">
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00743A]">
                      Stage &amp; mise en pratique
                    </dt>
                    <dd className="mt-1.5 text-[#14181A]">
                      {verifiedEnrichment.stageSummary}
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00743A]">
                      Mémoire &amp; soutenance
                    </dt>
                    <dd className="mt-1.5 text-[#14181A]">
                      {verifiedEnrichment.defenseSummary}
                    </dd>
                  </div>
                  <div className="pt-4">
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00743A]">
                      Poursuites &amp; passerelles HECM
                    </dt>
                    <dd className="mt-1.5 text-[#14181A]">
                      {verifiedEnrichment.bridgesNote}
                    </dd>
                    {bridgeTracks.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {bridgeTracks.map((bridge) => (
                          <a
                            key={bridge.slug}
                            href={buildFormationsUrl(bridge.slug)}
                            onClick={(e) =>
                              handleLinkClick(e, buildFormationsUrl(bridge.slug))
                            }
                            className="inline-flex items-center gap-2 border border-[#14181A]/18 hover:border-[#00743A] bg-[#F6F3EC] hover:bg-white text-[#14181A] hover:text-[#00743A] text-[14px] font-medium px-3.5 py-2 min-h-[40px] rounded-sm focus-ring-light transition-colors"
                          >
                            <span translate="no" className="font-semibold text-[#0B2A1C]">
                              {bridge.code}
                            </span>
                            <span>{bridge.title}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </dl>
              </section>

              {/* Liste des pièces du dossier d’inscription */}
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
                  {track.requiredDocuments.map((doc) => {
                    const isOptional = doc.includes('facultatif');
                    return (
                      <li
                        key={doc}
                        className={`flex items-start gap-3 ${isOptional ? 'text-[#4A524E]' : ''}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-2.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                            isOptional ? 'bg-[#14181A]/35' : 'bg-[#B5121B]'
                          }`}
                        />
                        <span>{doc}</span>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Liens vers les filières précédente et suivante */}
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

            {/* Colonne latérale droite fixe */}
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
                      {track.cycle === 'Licence (BAC+3)' && (
                        <span className="mt-1.5 block text-[13px] font-normal leading-[1.5] text-[#4A524E]">
                          Aucune série du Baccalauréat n’est refusée : les séries mentionnées sont indicatives, sous réserve que l’étudiant soit conscient des éventuels prérequis manquants et de la charge de travail supplémentaire à fournir.
                        </span>
                      )}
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
                  <div className="py-3">
                    <dt className="text-[#4A524E] flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Frais &amp; échelonnement</span>
                    </dt>
                    <dd className="mt-1 font-medium text-[#14181A]">
                      {verifiedEnrichment.paymentSchedule}
                    </dd>
                  </div>
                  <div className="py-3 last:pb-0">
                    <dt className="text-[#4A524E] flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Suivi numérique</span>
                    </dt>
                    <dd className="mt-1 font-medium text-[#14181A]">
                      {verifiedEnrichment.studentPortalNote}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Appel à l’action direct vers l’admission */}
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
                <div className="pt-2 border-t border-[#F6F3EC]/14 text-[13px] flex flex-col gap-1.5">
                  <a
                    href="https://hecm.inscription.africawebstudent.net/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F6F3EC]/85 hover:text-white underline underline-offset-4 focus-ring-dark"
                  >
                    Portail officiel d’inscription ↗
                  </a>
                  <a
                    href="/admissions#scolarite-officielle"
                    onClick={(e) => handleLinkClick(e, '/admissions')}
                    className="text-[#00A54F] hover:text-white underline underline-offset-4 focus-ring-dark"
                  >
                    Barème complet des 3 tranches
                  </a>
                </div>
              </div>

              {/* Carte de partage social et copie du lien */}
              <ShareCard
                heading="Partager cette fiche"
                shareUrl={trackShareUrl}
                title={`${track.code} — ${track.title} | HECM`}
                summary={track.excerpt}
                copyLabel="Copier le lien de la filière"
                copiedLabel="Lien copié dans le presse-papiers"
              />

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

      {/* Bandeau des filières associées */}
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
