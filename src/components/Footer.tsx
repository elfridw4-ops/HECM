import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SiteContent } from '../i18n/content';
import { HecmLogo } from './HecmLogo';
import { HolidaySparkles } from './HolidaySparkles';

interface FooterProps {
  content: SiteContent['footer'];
  onNavigateTarget?: (target: string) => void;
  onOpenEnrol: () => void;
  onOpenAdviser: () => void;
  onOpenLegal: (kind: 'privacy' | 'legal') => void;
  holidayActive?: boolean;
  holidayAnimationsEnabled?: boolean;
  reducedMotion?: boolean;
  onToggleHolidayAnimations?: () => void;
  onOpenHolidayCard?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  content,
  onNavigateTarget,
  onOpenEnrol,
  onOpenAdviser,
  onOpenLegal,
  holidayActive = false,
  holidayAnimationsEnabled = true,
  reducedMotion = false,
  onToggleHolidayAnimations,
  onOpenHolidayCard,
}) => {
  const [openColId, setOpenColId] = useState<string | null>(null);

  const toggleCol = (id: string) => {
    setOpenColId((prev) => (prev === id ? null : id));
  };

  const resolveFooterHref = (link: SiteContent['footer']['columns'][number]['links'][number]) => {
    if (link.external || link.href.startsWith('tel:') || link.href.startsWith('mailto:')) {
      return link.href;
    }
    if (link.href === '#actualites') return '/actualites';
    if (link.href === '#admissions') return '/admissions';
    if (link.href === '#campus') return '/campus';
    if (link.href === '#passeport') return '/international';
    if (link.href.startsWith('#')) return `/${link.href}`;
    return link.href;
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: SiteContent['footer']['columns'][number]['links'][number]
  ) => {
    if (link.action === 'enrol') {
      e.preventDefault();
      onOpenEnrol();
      return;
    }
    if (link.action === 'adviser') {
      e.preventDefault();
      onOpenAdviser();
      return;
    }
    if (
      onNavigateTarget &&
      !link.external &&
      !link.href.startsWith('tel:') &&
      !link.href.startsWith('mailto:') &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey &&
      e.button === 0
    ) {
      e.preventDefault();
      onNavigateTarget(resolveFooterHref(link));
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#0B2A1C] text-[#F6F3EC] py-16 px-[4.4%]">
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        <HolidaySparkles
          active={holidayActive && holidayAnimationsEnabled}
          reducedMotion={reducedMotion}
          density="footer"
          testId="footer-holiday-sparkles"
        />
      </div>
      <div className="max-w-[1320px] mx-auto relative z-10">
        {/* Grille 5 colonnes sur ordinateur / logo + accordéons sur mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 pb-12 border-b border-[#F6F3EC]/16">
          {/* Colonne 1 : logo officiel et slogan */}
          <div className="lg:col-span-1">
            <HecmLogo />
            <p className="mt-4 text-[15px] leading-[1.55] text-[#F6F3EC]/82 max-w-[26ch]">
              {content.tagline}
            </p>
          </div>

          {/* Colonnes 2 à 5 */}
          {content.columns.map((col) => {
            const isOpen = openColId === col.id;
            return (
              <div key={col.id} className="border-b border-[#F6F3EC]/14 lg:border-b-0 pb-3 lg:pb-0">
                {/* Bouton accordéon sur mobile */}
                <button
                  type="button"
                  onClick={() => toggleCol(col.id)}
                  aria-expanded={isOpen}
                  className="lg:hidden w-full flex items-center justify-between min-h-[44px] text-left font-medium text-[17px] tracking-[0.01em] text-[#F6F3EC] cursor-pointer focus-ring-dark"
                >
                  <span>{col.title}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* Titre de colonne statique sur ordinateur */}
                <h3 className="hidden lg:block font-medium text-[17px] tracking-[0.01em] text-[#F6F3EC]">
                  {col.title}
                </h3>

                {/* Contenu repliable sur mobile / toujours visible sur ordinateur */}
                <div
                  className="accordion-panel lg:block"
                  data-open={isOpen ? 'true' : 'false'}
                >
                  <ul className="accordion-inner lg:mt-4 space-y-2.5 pt-2 lg:pt-0">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={resolveFooterHref(link)}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                          onClick={(e) => handleLinkClick(e, link)}
                          className="inline-block py-1 text-[15px] text-[#F6F3EC]/80 hover:text-[#F6F3EC] underline-offset-4 hover:underline focus-ring-dark"
                          style={{
                            transitionProperty: 'color',
                            transitionDuration: '200ms',
                          }}
                        >
                          {link.label}
                          {link.external && (
                            <span aria-hidden="true" className="ml-1 text-[12px]">
                              ↗
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note personnelle de l’auteur (hors site officiel) */}
        <div
          data-testid="footer-author-note"
          className="py-6 border-b border-[#F6F3EC]/14"
        >
          <p className="text-[14px] leading-[1.65] text-[#F6F3EC]/85 max-w-[82ch]">
            {(() => {
              const authorName = 'Horacio CHINKOUN';
              const parts = content.authorNote.split(authorName);
              if (parts.length !== 2) return content.authorNote;
              return (
                <>
                  {parts[0]}
                  <a
                    href="https://horaciochinkoun.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="footer-author-link"
                    title="Visiter horaciochinkoun.site"
                    className="font-medium text-[#F7D97E] hover:text-[#F6F3EC] underline underline-offset-4 decoration-[#F7D97E]/60 hover:decoration-[#F6F3EC] transition-colors focus-ring-dark"
                  >
                    {authorName}
                  </a>
                  {parts[1]}
                </>
              );
            })()}
          </p>
        </div>

        {/* Barre inférieure : droits d’auteur à gauche, liens légaux à droite */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[14px] text-[#F6F3EC]/75">
          <p>{content.copyright}</p>

          <div className="flex flex-wrap items-center gap-5">
            {holidayActive && onOpenHolidayCard && (
              <button
                type="button"
                onClick={onOpenHolidayCard}
                data-testid="footer-holiday-card-btn"
                className="py-1 min-h-[44px] sm:min-h-0 text-[#FFF2B8] hover:text-[#F6F3EC] underline-offset-4 hover:underline cursor-pointer focus-ring-dark"
              >
                Carte de vœux
              </button>
            )}
            {holidayActive && onToggleHolidayAnimations && (
              <button
                type="button"
                onClick={onToggleHolidayAnimations}
                aria-pressed={holidayAnimationsEnabled}
                data-testid="footer-holiday-toggle"
                className="py-1 min-h-[44px] sm:min-h-0 text-[#F7D97E] hover:text-[#F6F3EC] underline-offset-4 hover:underline cursor-pointer focus-ring-dark"
              >
                {holidayAnimationsEnabled
                  ? 'Ambiance fêtes : activée'
                  : 'Ambiance fêtes : désactivée'}
              </button>
            )}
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
          </div>
        </div>
      </div>
    </footer>
  );
};
