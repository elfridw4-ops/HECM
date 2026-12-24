import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { NewsArticleData, SiteContent } from '../i18n/content';
import { useRevealOnce } from '../hooks/useRevealOnce';
import { buildNewsUrl } from '../utils/newsRouter';

interface NewsSectionProps {
  content: SiteContent['news'];
  onNavigate: (url: string) => void;
  reducedMotion: boolean;
}

const ArticlePhoto: React.FC<{
  article: NewsArticleData;
  className?: string;
}> = ({ article, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-[#0B2A1C] text-[#F6F3EC] p-4 flex flex-col justify-between ${className}`}
        role="img"
        aria-label={article.altText}
      >
        <span className="text-[11px] tracking-[0.1em] uppercase text-[#F6F3EC]/70">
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
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] group-focus-within:scale-[1.03] ${className}`}
      style={{ transitionTimingFunction: 'var(--ease-sceau)' }}
    />
  );
};

export const NewsSection: React.FC<NewsSectionProps> = ({
  content,
  onNavigate,
  reducedMotion,
}) => {
  const { ref, visible } = useRevealOnce<HTMLElement>(reducedMotion);
  const featured = content.articles.slice(0, 3);
  const lead = featured[0];
  const secondary = featured.slice(1);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(url);
  };

  if (!lead) return null;

  return (
    <section
      id="actualites"
      ref={ref}
      aria-labelledby="news-heading"
      className="bg-[#F6F3EC] text-[#14181A] py-20 px-[4.4%]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 reveal-item ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
              {content.kicker}
            </p>
            <h2
              id="news-heading"
              className="mt-2 font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]"
            >
              {content.title}
            </h2>
          </div>

          <a
            href={buildNewsUrl()}
            onClick={(e) => handleLinkClick(e, buildNewsUrl())}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] py-2 min-h-[44px] focus-ring-light"
          >
            <span>
              {content.allNewsLabel} ({content.articles.length})
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Grille 12 colonnes : article principal (7 col.) et 2 brèves empilées (5 col.) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Article principal */}
          <article
            className={`lg:col-span-7 group relative bg-white border border-[#14181A]/12 rounded-sm overflow-hidden reveal-item ${
              visible ? 'is-visible' : ''
            }`}
            style={{
              transitionDelay: visible ? '100ms' : '0ms',
            }}
          >
            <div className="aspect-[3/2] w-full overflow-hidden bg-[#0B2A1C]">
              <ArticlePhoto article={lead} />
            </div>

            <div className="p-7 lg:p-8">
              <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#4A524E]">
                <time dateTime={lead.isoDate}>{lead.date}</time>
                <span aria-hidden="true">·</span>
                <span>{lead.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{lead.readTimeMinutes}&nbsp;min</span>
              </div>

              <h3 className="mt-2 font-display text-[30px] lg:text-[36px] leading-[1.15] tracking-[-0.015em] text-[#14181A]">
                <a
                  href={buildNewsUrl(lead.id)}
                  onClick={(e) => handleLinkClick(e, buildNewsUrl(lead.id))}
                  className="after:absolute after:inset-0 focus-ring-light rounded-sm outline-none"
                >
                  {lead.title}
                </a>
              </h3>

              <p className="mt-3 text-[16px] leading-[1.6] text-[#4A524E]">
                {lead.excerpt}
              </p>

              <div className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] group-hover:text-[#00552B]">
                <span>{content.readLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-focus-within:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </div>
          </article>

          {/* 2 articles secondaires empilés sur 5 colonnes */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondary.map((article, idx) => (
              <article
                key={article.id}
                className={`group relative flex-1 bg-white border border-[#14181A]/12 rounded-sm overflow-hidden flex flex-col sm:flex-row sm:items-center sm:p-5 sm:gap-5 reveal-item ${
                  visible ? 'is-visible' : ''
                }`}
                style={{
                  transitionDelay: visible ? `${200 + idx * 60}ms` : '0ms',
                }}
              >
                <div className="aspect-[3/2] w-full sm:w-44 xl:w-[228px] shrink-0 overflow-hidden bg-[#0B2A1C] sm:rounded-sm">
                  <ArticlePhoto article={article} className="object-center" />
                </div>

                <div className="p-6 sm:p-0 flex-1 flex flex-col justify-between self-stretch">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#4A524E]">
                      <time dateTime={article.isoDate}>{article.date}</time>
                      <span aria-hidden="true">·</span>
                      <span>{article.category}</span>
                    </div>

                    <h3 className="mt-2 font-display text-[28px] leading-[1.15] text-[#14181A]">
                      <a
                        href={buildNewsUrl(article.id)}
                        onClick={(e) => handleLinkClick(e, buildNewsUrl(article.id))}
                        className="after:absolute after:inset-0 focus-ring-light rounded-sm outline-none"
                      >
                        {article.title}
                      </a>
                    </h3>

                    <p className="mt-2 text-[15px] leading-[1.55] text-[#4A524E]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] group-hover:text-[#00552B]">
                    <span>{content.readLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-focus-within:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-8 text-[14px] text-[#4A524E]">{content.archiveNote}</p>
      </div>
    </section>
  );
};
