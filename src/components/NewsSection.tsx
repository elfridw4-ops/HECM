import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NewsArticleData, SiteContent } from '../i18n/content';
import { useRevealOnce } from '../hooks/useRevealOnce';

interface NewsSectionProps {
  content: SiteContent['news'];
  onOpenArticle: (article: NewsArticleData) => void;
  reducedMotion: boolean;
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  content,
  onOpenArticle,
  reducedMotion,
}) => {
  const { ref, visible } = useRevealOnce<HTMLElement>(reducedMotion);
  const lead = content.articles[0];
  const secondary = content.articles.slice(1);

  return (
    <section
      id="actualites"
      ref={ref}
      aria-labelledby="news-heading"
      className="bg-[#F6F3EC] text-[#14181A] py-24 px-[4.4%]"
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
            href={`#news-${lead.id}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenArticle(lead);
            }}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] py-2 min-h-[44px] focus-ring-light"
          >
            <span>{content.allNewsLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 12-column layout: 7 cols lead story + 5 cols stacked secondary stories */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Lead story */}
          <article
            className={`lg:col-span-7 group relative bg-white border border-[#14181A]/12 rounded-sm overflow-hidden reveal-item ${
              visible ? 'is-visible' : ''
            }`}
            style={{
              transitionDelay: visible ? '100ms' : '0ms',
            }}
          >
            <div className="aspect-[3/2] w-full overflow-hidden bg-[#0B2A1C]">
              <svg
                viewBox="0 0 900 600"
                className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                style={{ transitionTimingFunction: 'var(--ease-sceau)' }}
                role="img"
                aria-label={lead.altText}
              >
                <rect width="900" height="600" fill="#0B2A1C" />
                <g stroke="#F6F3EC" strokeOpacity="0.1" fill="none">
                  <ellipse cx="450" cy="300" rx="280" ry="125" />
                  <ellipse cx="450" cy="300" rx="210" ry="90" stroke="#00A54F" strokeOpacity="0.4" />
                </g>
                <text
                  x="48"
                  y="72"
                  fill="#F6F3EC"
                  fillOpacity="0.7"
                  fontFamily="'IBM Plex Sans', sans-serif"
                  fontSize="16"
                  letterSpacing="2"
                >
                  {lead.category.toUpperCase()} · {lead.date.toUpperCase()}
                </text>
                <text
                  x="48"
                  y="536"
                  fill="#F6F3EC"
                  fillOpacity="0.82"
                  fontFamily="'EB Garamond', Georgia, serif"
                  fontSize="42"
                >
                  HECM — ÉCOLE LEADER
                </text>
              </svg>
            </div>

            <div className="p-7 lg:p-8">
              <div className="flex items-center gap-2 text-[13px] font-medium text-[#4A524E]">
                <time dateTime="2024-05">{lead.date}</time>
                <span aria-hidden="true">·</span>
                <span>{lead.category}</span>
              </div>

              <h3 className="mt-2 font-display text-[30px] lg:text-[36px] leading-[1.15] tracking-[-0.015em] text-[#14181A]">
                <a
                  href={`#article-${lead.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenArticle(lead);
                  }}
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

          {/* 2 Secondary stories stacked on 5 columns */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondary.map((article, idx) => (
              <article
                key={article.id}
                className={`group relative flex-1 bg-white border border-[#14181A]/12 rounded-sm p-6 lg:p-7 flex flex-col justify-between reveal-item ${
                  visible ? 'is-visible' : ''
                }`}
                style={{
                  transitionDelay: visible ? `${200 + idx * 60}ms` : '0ms',
                }}
              >
                <div>
                  <div className="flex items-center gap-2 text-[13px] font-medium text-[#4A524E]">
                    <time dateTime="2024-05">{article.date}</time>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-[26px] leading-[1.2] text-[#14181A]">
                    <a
                      href={`#article-${article.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenArticle(article);
                      }}
                      className="after:absolute after:inset-0 focus-ring-light rounded-sm outline-none"
                    >
                      {article.title}
                    </a>
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.55] text-[#4A524E]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-[#00743A] group-hover:text-[#00552B]">
                  <span>{content.readLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-focus-within:translate-x-1"
                    aria-hidden="true"
                  />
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
