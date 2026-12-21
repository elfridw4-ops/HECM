import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Copy,
  MapPin,
} from 'lucide-react';
import { NewsArticleData, SiteContent } from '../i18n/content';
import {
  ALL_NEWS_CATEGORY,
  buildNewsUrl,
  filterNewsArticles,
  getAdjacentArticles,
  getNewsCategories,
} from '../utils/newsRouter';

interface NewsPageProps {
  content: SiteContent['news'];
  mode: 'index' | 'article';
  activeCategory?: string;
  slug?: string;
  onNavigate: (url: string) => void;
  onOpenEnrol: () => void;
  onOpenAdviser: () => void;
  reducedMotion: boolean;
}

const ArticleFigureImage: React.FC<{
  article: NewsArticleData;
  priority?: boolean;
  className?: string;
}> = ({ article, priority = false, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={article.altText}
        className={`w-full h-full bg-[#0B2A1C] text-[#F6F3EC] p-6 flex flex-col justify-between ${className}`}
      >
        <span className="text-[12px] tracking-[0.08em] uppercase text-[#F6F3EC]/70">
          {article.category} · {article.date}
        </span>
        <span className="font-display text-[28px] leading-tight">
          HECM — École Leader
        </span>
      </div>
    );
  }

  return (
    <img
      src={article.imageSrc}
      alt={article.altText}
      width={1200}
      height={800}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover object-top ${className}`}
    />
  );
};

function isPlainLeftClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0;
}

export const NewsPage: React.FC<NewsPageProps> = ({
  content,
  mode,
  activeCategory = ALL_NEWS_CATEGORY,
  slug,
  onNavigate,
  onOpenEnrol,
  onOpenAdviser,
  reducedMotion,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    onNavigate(url);
  };

  // Thin horizontal reading progress indicator on single article pages
  useEffect(() => {
    if (mode !== 'article' || reducedMotion) {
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

  useEffect(() => {
    setFeaturedIndex(0);
  }, [activeCategory]);

  // View 1: Editorial Journal Archive (/actualites)
  if (mode === 'index') {
    const categories = getNewsCategories(content.articles);
    const filtered = filterNewsArticles(content.articles, activeCategory);
    const safeFeaturedIdx =
      filtered.length > 0 ? Math.min(featuredIndex, filtered.length - 1) : 0;
    const lead = filtered[safeFeaturedIdx] ?? null;
    const rest = filtered.filter((_, idx) => idx !== safeFeaturedIdx);
    const railItems = filtered.slice(0, 4);

    return (
      <div className="bg-[#F6F3EC] text-[#14181A]">
        {/* Dark Vert Nuit Editorial Cover Hero (inspired by Pergamum.jpg) */}
        <header className="relative bg-[#0B2A1C] text-[#F6F3EC] pt-[108px] overflow-hidden">
          {lead ? (
            <div className="relative max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[410px]">
              {/* Left editorial cover message */}
              <div className="relative z-10 lg:col-span-6 px-[4.4%] lg:pl-[8.8%] lg:pr-10 py-8 lg:py-12 flex flex-col justify-center">
                <nav aria-label="Fil d’Ariane" className="text-[14px] text-[#F6F3EC]/78">
                  <ol className="flex flex-wrap items-center gap-2">
                    <li>
                      <a
                        href="/"
                        onClick={(e) => handleLinkClick(e, '/')}
                        className="hover:text-white underline-offset-4 hover:underline focus-ring-dark rounded-sm"
                      >
                        {content.backToHomeLabel}
                      </a>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page" className="text-[#F6F3EC] font-medium">
                      {content.kicker}
                    </li>
                  </ol>
                </nav>

                <div className="mt-7 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#F6F3EC]/85">
                  <span className="uppercase tracking-[0.08em] font-semibold text-[#00A54F]">
                    {lead.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={lead.isoDate}>{lead.date}</time>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {lead.readTimeMinutes}&nbsp;min de lecture
                  </span>
                </div>

                <h1 className="mt-3 font-display text-[clamp(2.2rem,3.9vw,3.55rem)] leading-[1.08] tracking-[-0.015em] text-[#F6F3EC] [text-wrap:balance]">
                  {lead.title}
                </h1>

                <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.6] text-[#F6F3EC]/86 max-w-[50ch]">
                  {lead.excerpt}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={buildNewsUrl(lead.id)}
                    onClick={(e) => handleLinkClick(e, buildNewsUrl(lead.id))}
                    className="btn-hecm inline-flex items-center gap-2 border border-[#F6F3EC]/65 hover:bg-[#00743A] hover:border-[#00743A] text-[#F6F3EC] font-semibold text-[15px] px-6 py-3 min-h-[46px] rounded focus-ring-dark"
                  >
                    <span>{content.readLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <span className="text-[14px] text-[#F6F3EC]/72">
                    {lead.location}
                  </span>
                </div>
              </div>

              {/* Right blended editorial photograph */}
              <div className="relative lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[410px] overflow-hidden bg-[#0B2A1C]">
                <ArticleFigureImage
                  article={lead}
                  priority
                  className="object-cover object-[50%_20%]"
                />
                {/* Soft left gradient fade into Vert Nuit (desktop only) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden lg:block absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, #0B2A1C 0%, rgba(11,42,28,0.62) 22%, rgba(11,42,28,0.12) 55%, rgba(11,42,28,0.28) 100%)',
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="max-w-[1320px] mx-auto px-[4.4%] py-14">
              <h1 className="font-display text-[clamp(2.4rem,4.2vw,3.8rem)] leading-[1.08] text-[#F6F3EC]">
                {content.journalTitle}
              </h1>
              <p className="mt-3 text-[17px] text-[#F6F3EC]/82 max-w-[58ch]">
                {content.journalSubtitle}
              </p>
            </div>
          )}

          {/* Pergamum-inspired Bottom Dispatch Index Strip */}
          {railItems.length > 0 && (
            <div className="border-t border-[#F6F3EC]/14 bg-[#0B2A1C]">
              <div className="max-w-[1320px] mx-auto px-[4.4%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F6F3EC]/12">
                {railItems.map((item, idx) => {
                  const isActive = idx === safeFeaturedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFeaturedIndex(idx)}
                      aria-pressed={isActive}
                      className={`text-left py-4 px-0 sm:px-5 first:sm:pl-0 last:sm:pr-0 border-t-2 cursor-pointer focus-ring-dark transition-colors ${
                        isActive
                          ? 'border-[#00A54F] text-[#F6F3EC]'
                          : 'border-transparent text-[#F6F3EC]/72 hover:text-[#F6F3EC]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[12px] uppercase tracking-[0.07em]">
                        <span className="font-semibold text-[#00A54F] tabular-nums">
                          {String(idx + 1).padStart(2, '0')} · {item.category}
                        </span>
                        <time
                          dateTime={item.isoDate}
                          className="text-[#F6F3EC]/62 tabular-nums"
                        >
                          {item.date}
                        </time>
                      </div>
                      <p className="mt-2 font-medium text-[15px] leading-[1.35] line-clamp-2">
                        {item.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Category Filter Rail in Brand Green Strip */}
          <div className="bg-[#00552B] border-t border-[#F6F3EC]/14">
            <div className="max-w-[1320px] mx-auto px-[4.4%] py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Filtrer les actualités par rubrique"
                className="flex flex-wrap items-center gap-2"
              >
                {categories.map((category) => {
                  const count =
                    category === ALL_NEWS_CATEGORY
                      ? content.articles.length
                      : content.articles.filter((a) => a.category === category).length;
                  const isActive = activeCategory === category;
                  const targetUrl = buildNewsUrl(undefined, category);
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onNavigate(targetUrl)}
                      className={`px-3.5 py-2 min-h-[38px] text-[14px] font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-ring-dark transition-colors ${
                        isActive
                          ? 'bg-[#F6F3EC] text-[#0B2A1C] font-semibold'
                          : 'bg-[#0B2A1C]/35 text-[#F6F3EC] hover:bg-[#0B2A1C]/65 border border-[#F6F3EC]/25'
                      }`}
                    >
                      <span>{category}</span>{' '}
                      <span className="tabular-nums opacity-80">({count})</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[13px] font-medium text-[#F6F3EC]/85 uppercase tracking-[0.06em]">
                Journal numérique · {content.articles.length} dépêches
              </p>
            </div>
          </div>
        </header>

        {/* Journal Broadsheet Archive Grid */}
        <div className="py-16 lg:py-20 px-[4.4%]">
          <div className="max-w-[1320px] mx-auto">
            {filtered.length === 0 ? (
              <div className="bg-white border border-[#14181A]/14 rounded-sm p-8 lg:p-12 text-center max-w-xl mx-auto">
                <p className="font-display text-[28px] text-[#14181A]">
                  {content.emptyFilterBody}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('/actualites')}
                    className="btn-hecm bg-[#0B2A1C] text-[#F6F3EC] font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-light"
                  >
                    {content.resetFilterLabel}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-4 border-b border-[#14181A]/12">
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                      Archives & dépêches
                    </p>
                    <h2 className="mt-1 font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] text-[#14181A]">
                      {rest.length > 0 ? 'Autres publications' : content.journalTitle}
                    </h2>
                  </div>
                  <p className="text-[14px] text-[#4A524E] tabular-nums">
                    {filtered.length}{' '}
                    {filtered.length > 1 ? 'articles dans cette rubrique' : 'article dans cette rubrique'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {(rest.length > 0 ? rest : filtered).map((article) => (
                    <article
                      key={article.id}
                      className="group relative bg-white border border-[#14181A]/12 rounded-sm overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[3/2] w-full overflow-hidden bg-[#0B2A1C]">
                          <ArticleFigureImage
                            article={article}
                            className="transition-transform duration-300 group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
                          />
                        </div>

                        <div className="p-6">
                          <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#4A524E]">
                            <time dateTime={article.isoDate}>
                              {article.date}
                            </time>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#00743A] font-semibold">
                              {article.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {article.readTimeMinutes}&nbsp;min
                            </span>
                          </div>

                          <h3 className="mt-2.5 font-display text-[28px] leading-[1.15] tracking-[-0.01em] text-[#14181A]">
                            <a
                              href={buildNewsUrl(article.id)}
                              onClick={(e) =>
                                handleLinkClick(e, buildNewsUrl(article.id))
                              }
                              className="after:absolute after:inset-0 focus-ring-light rounded-sm outline-none"
                            >
                              {article.title}
                            </a>
                          </h3>

                          <p className="mt-3 text-[15px] leading-[1.6] text-[#4A524E]">
                            {article.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-3 border-t border-[#14181A]/8 flex items-center justify-between gap-3">
                        <span className="text-[13px] text-[#4A524E]">
                          {article.location}
                        </span>
                        <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] group-hover:text-[#00552B]">
                          <span>{content.readLabel}</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}

            <div className="mt-14 pt-8 border-t border-[#14181A]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-[14px] text-[#4A524E]">{content.archiveNote}</p>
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

  // View 2: Dedicated Long-Form Editorial Article (/actualites/<slug>)
  const article = content.articles.find((a) => a.id === slug) ?? null;

  if (!article) {
    return (
      <div className="bg-[#F6F3EC] text-[#14181A] pt-[124px] pb-24 px-[4.4%]">
        <div className="max-w-2xl mx-auto bg-white border border-[#14181A]/14 rounded-sm p-8 lg:p-12">
          <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#B5121B]">
            404 · {content.kicker}
          </p>
          <h1 className="mt-2 font-display text-[36px] leading-[1.15] text-[#14181A]">
            {content.notFoundTitle}
          </h1>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#4A524E]">
            {content.notFoundBody}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/actualites"
              onClick={(e) => handleLinkClick(e, '/actualites')}
              className="btn-hecm inline-flex items-center gap-2 bg-[#0B2A1C] text-[#F6F3EC] font-medium text-[15px] px-5 py-3 min-h-[44px] rounded focus-ring-light"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{content.backToJournalLabel}</span>
            </a>
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-2 border border-[#14181A]/20 text-[#14181A] font-medium text-[15px] px-5 py-3 min-h-[44px] rounded hover:bg-[#F6F3EC] focus-ring-light"
            >
              <span>{content.backToHomeLabel}</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  const { previous, next, related } = getAdjacentArticles(
    content.articles,
    article.id
  );

  const handleCopyShareUrl = async () => {
    const shareUrl = `${window.location.origin}${buildNewsUrl(article.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
    } catch {
      setCopiedUrl(true);
    }
  };

  return (
    <article className="bg-[#F6F3EC] text-[#14181A]">
      {/* Thin horizontal reading progress indicator below 88px fixed header */}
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

      {/* Editorial Article Masthead Band */}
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
                  {content.backToHomeLabel}
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a
                  href="/actualites"
                  onClick={(e) => handleLinkClick(e, '/actualites')}
                  className="hover:text-[#00743A] underline-offset-4 hover:underline focus-ring-light rounded-sm"
                >
                  {content.kicker}
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#14181A] font-medium truncate max-w-[36ch]">
                {article.title}
              </li>
            </ol>
          </nav>

          {/* Clean unboxed metadata separators */}
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] font-medium text-[#4A524E]">
            <a
              href={buildNewsUrl(undefined, article.category)}
              onClick={(e) =>
                handleLinkClick(e, buildNewsUrl(undefined, article.category))
              }
              className="text-[#00743A] hover:text-[#00552B] font-semibold uppercase tracking-[0.06em] text-[13px] focus-ring-light rounded-sm"
            >
              {article.category}
            </a>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <time dateTime={article.isoDate}>{article.date}</time>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{article.location}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{article.readTimeMinutes}&nbsp;min de lecture</span>
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.09] tracking-[-0.015em] text-[#14181A] max-w-[26ch] [text-wrap:balance]">
            {article.title}
          </h1>

          <p className="mt-5 text-[20px] leading-[1.55] text-[#4A524E] max-w-[62ch]">
            {article.excerpt}
          </p>

          <p className="mt-5 text-[14px] font-medium text-[#14181A]">
            Par {article.author}
            <span aria-hidden="true" className="mx-2 text-[#4A524E]">
              ·
            </span>
            <span className="text-[#4A524E] font-normal">{article.sourceLabel}</span>
          </p>
        </div>
      </header>

      {/* Lead Documentary Figure + Asymmetric Reading Column */}
      <div className="py-12 lg:py-16 px-[4.4%]">
        <div className="max-w-[1140px] mx-auto">
          <figure className="bg-white border border-[#14181A]/12 rounded-sm overflow-hidden">
            <div className="aspect-[16/10] sm:aspect-[3/2] max-h-[640px] w-full overflow-hidden bg-[#0B2A1C]">
              <ArticleFigureImage article={article} priority />
            </div>
            <figcaption className="px-5 py-3.5 text-[15px] leading-[1.5] text-[#4A524E] border-t border-[#14181A]/10">
              {article.imageCaption}
            </figcaption>
          </figure>

          {/* 70% Narrative Prose / 30% Institutional Margin Rail */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Main Editorial Prose */}
            <div className="lg:col-span-8 max-w-[68ch] space-y-6">
              {article.fullText.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`text-[18px] sm:text-[19px] leading-[1.78] text-[#14181A] ${
                    idx === 0
                      ? 'first-letter:font-display first-letter:text-[3.4rem] first-letter:leading-[0.84] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#00743A]'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              {/* Hairline Pull Quote (no thick left border per constitution) */}
              {article.pullQuote && (
                <blockquote className="my-10 py-6 border-y border-[#14181A]/18">
                  <p className="font-display italic text-[28px] leading-[1.3] text-[#0B2A1C]">
                    «&nbsp;{article.pullQuote}&nbsp;»
                  </p>
                </blockquote>
              )}

              {/* Factual Takeaways Box */}
              {article.highlights.length > 0 && (
                <section
                  aria-labelledby="article-highlights-heading"
                  className="bg-white border border-[#14181A]/14 rounded-sm p-6 sm:p-7"
                >
                  <h2
                    id="article-highlights-heading"
                    className="font-display text-[28px] leading-[1.15] text-[#14181A]"
                  >
                    {content.keyTakeawaysTitle}
                  </h2>
                  <ul className="mt-4 space-y-3 text-[16px] leading-[1.6] text-[#14181A]">
                    {article.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#00743A] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Previous / Next Dispatch Links */}
              <nav
                aria-label="Navigation entre les articles"
                className="pt-8 border-t border-[#14181A]/14 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {previous ? (
                  <a
                    href={buildNewsUrl(previous.id)}
                    onClick={(e) => handleLinkClick(e, buildNewsUrl(previous.id))}
                    className="group bg-white border border-[#14181A]/12 hover:border-[#00743A]/45 rounded-sm p-5 focus-ring-light"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.06em] text-[#4A524E]">
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Dépêche précédente</span>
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
                    href={buildNewsUrl(next.id)}
                    onClick={(e) => handleLinkClick(e, buildNewsUrl(next.id))}
                    className="group bg-white border border-[#14181A]/12 hover:border-[#00743A]/45 rounded-sm p-5 sm:text-right focus-ring-light"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.06em] text-[#4A524E]">
                      <span>Dépêche suivante</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="mt-2 block font-medium text-[18px] leading-snug text-[#14181A] group-hover:text-[#00743A]">
                      {next.title}
                    </span>
                  </a>
                )}
              </nav>
            </div>

            {/* Right Margin Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[116px]">
              {/* Share Card */}
              <div className="bg-white border border-[#14181A]/12 rounded-sm p-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#4A524E]">
                  Partager cette dépêche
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
                        {content.copiedLabel}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{content.shareLabel}</span>
                    </>
                  )}
                </button>
                <div className="sr-only" aria-live="polite">
                  {copiedUrl ? content.copiedLabel : ''}
                </div>
              </div>

              {/* Direct Admission CTA */}
              <div className="bg-[#0B2A1C] text-[#F6F3EC] rounded-sm p-6 space-y-4">
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#00A54F]">
                  Rentrée & orientation
                </p>
                <h2 className="font-display text-[28px] leading-[1.15] text-[#F6F3EC]">
                  Rejoindre l’École Leader
                </h2>
                <p className="text-[15px] leading-[1.55] text-[#F6F3EC]/82">
                  Comparez les 13 Licences, 7 Masters et nos 10 campus au Bénin ou déposez votre demande de pré-inscription en ligne.
                </p>
                <div className="pt-1 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenEnrol}
                    className="btn-hecm w-full bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[15px] px-5 py-3 min-h-[44px] rounded cursor-pointer focus-ring-dark"
                  >
                    S’inscrire maintenant
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAdviser}
                    className="w-full border border-[#F6F3EC]/35 text-[#F6F3EC] hover:bg-[#F6F3EC]/10 font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-dark"
                  >
                    Parler à un conseiller
                  </button>
                </div>
              </div>

              <div>
                <a
                  href="/actualites"
                  onClick={(e) => handleLinkClick(e, '/actualites')}
                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] py-2 focus-ring-light"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{content.backToJournalLabel}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Related Dispatches Band */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-news-heading"
          className="bg-white border-t border-[#14181A]/12 py-16 px-[4.4%]"
        >
          <div className="max-w-[1140px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2
                id="related-news-heading"
                className="font-display text-[30px] leading-[1.15] text-[#14181A]"
              >
                {content.relatedTitle}
              </h2>
              <a
                href="/actualites"
                onClick={(e) => handleLinkClick(e, '/actualites')}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] py-1 focus-ring-light"
              >
                <span>{content.allNewsLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <article
                  key={rel.id}
                  className="group relative bg-[#F6F3EC] border border-[#14181A]/12 rounded-sm overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[3/2] w-full overflow-hidden bg-[#0B2A1C]">
                      <ArticleFigureImage
                        article={rel}
                        className="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-[13px] font-medium text-[#4A524E]">
                        <time dateTime={rel.isoDate}>{rel.date}</time>
                        <span aria-hidden="true">·</span>
                        <span>{rel.category}</span>
                      </div>
                      <h3 className="mt-2 font-medium text-[19px] leading-[1.25] text-[#14181A]">
                        <a
                          href={buildNewsUrl(rel.id)}
                          onClick={(e) => handleLinkClick(e, buildNewsUrl(rel.id))}
                          className="after:absolute after:inset-0 focus-ring-light rounded-sm outline-none"
                        >
                          {rel.title}
                        </a>
                      </h3>
                    </div>
                  </div>

                  <div className="px-5 pb-5 inline-flex items-center gap-2 text-[14px] font-semibold text-[#00743A] group-hover:text-[#00552B]">
                    <span>{content.readLabel}</span>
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
