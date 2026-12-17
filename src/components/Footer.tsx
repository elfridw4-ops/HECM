import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Locale, SiteContent } from '../i18n/content';
import { HecmLogo } from './HecmLogo';

interface FooterProps {
  locale: Locale;
  content: SiteContent['footer'];
  onChangeLocale: (next: Locale) => void;
  onOpenEnrol: () => void;
  onOpenAdviser: () => void;
  onOpenLegal: (kind: 'privacy' | 'legal') => void;
}

export const Footer: React.FC<FooterProps> = ({
  locale,
  content,
  onChangeLocale,
  onOpenEnrol,
  onOpenAdviser,
  onOpenLegal,
}) => {
  const [openColId, setOpenColId] = useState<string | null>(null);

  const toggleCol = (id: string) => {
    setOpenColId((prev) => (prev === id ? null : id));
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    action?: 'enrol' | 'legal' | 'programme' | 'adviser'
  ) => {
    if (action === 'enrol') {
      e.preventDefault();
      onOpenEnrol();
    } else if (action === 'adviser') {
      e.preventDefault();
      onOpenAdviser();
    }
  };

  return (
    <footer className="bg-[#0B2A1C] text-[#F6F3EC] py-16 px-[4.4%]">
      <div className="max-w-[1320px] mx-auto">
        {/* Desktop 5-column layout / Mobile logo + accordions */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 pb-12 border-b border-[#F6F3EC]/16">
          {/* Column 1: Logo on white surface + tagline */}
          <div className="lg:col-span-1">
            <HecmLogo onLightPill />
            <p className="mt-4 text-[15px] leading-[1.55] text-[#F6F3EC]/82 max-w-[26ch]">
              {content.tagline}
            </p>
          </div>

          {/* Columns 2-5 */}
          {content.columns.map((col) => {
            const isOpen = openColId === col.id;
            return (
              <div key={col.id} className="border-b border-[#F6F3EC]/14 lg:border-b-0 pb-3 lg:pb-0">
                {/* Mobile accordion button */}
                <button
                  type="button"
                  onClick={() => toggleCol(col.id)}
                  aria-expanded={isOpen}
                  className="lg:hidden w-full flex items-center justify-between min-h-[44px] text-left font-display text-[22px] text-[#F6F3EC] cursor-pointer focus-ring-dark"
                >
                  <span>{col.title}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* Desktop static column heading */}
                <h3 className="hidden lg:block font-display text-[22px] text-[#F6F3EC]">
                  {col.title}
                </h3>

                {/* Mobile accordion body + Desktop always visible */}
                <div
                  className="accordion-panel lg:block"
                  data-open={isOpen ? 'true' : 'false'}
                >
                  <ul className="accordion-inner lg:mt-4 space-y-2.5 pt-2 lg:pt-0">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          onClick={(e) => handleLinkClick(e, link.action)}
                          className="inline-block py-1 text-[15px] text-[#F6F3EC]/80 hover:text-[#F6F3EC] underline-offset-4 hover:underline focus-ring-dark"
                          style={{
                            transitionProperty: 'color',
                            transitionDuration: '200ms',
                          }}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom bar: Copyright left, Legal + FR|EN right */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[14px] text-[#F6F3EC]/75">
          <p>{content.copyright}</p>

          <div className="flex flex-wrap items-center gap-5">
            {content.legalLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLegal(item.id)}
                className="py-1 min-h-[44px] sm:min-h-0 hover:text-[#F6F3EC] underline-offset-4 hover:underline cursor-pointer focus-ring-dark"
              >
                {item.label}
              </button>
            ))}

            <div className="inline-flex items-center gap-1 pl-2 border-l border-[#F6F3EC]/20">
              <button
                type="button"
                onClick={() => onChangeLocale('fr')}
                aria-pressed={locale === 'fr'}
                className={`px-2 py-1 min-h-[44px] sm:min-h-0 rounded cursor-pointer focus-ring-dark ${
                  locale === 'fr' ? 'text-[#F6F3EC] font-semibold underline' : 'text-[#F6F3EC]/70 hover:text-[#F6F3EC]'
                }`}
              >
                FR
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onChangeLocale('en')}
                aria-pressed={locale === 'en'}
                className={`px-2 py-1 min-h-[44px] sm:min-h-0 rounded cursor-pointer focus-ring-dark ${
                  locale === 'en' ? 'text-[#F6F3EC] font-semibold underline' : 'text-[#F6F3EC]/70 hover:text-[#F6F3EC]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
