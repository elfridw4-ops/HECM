import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Locale, SiteContent } from '../i18n/content';
import { HecmLogo } from './HecmLogo';

interface HeaderProps {
  locale: Locale;
  content: SiteContent['header'];
  activeSection: string;
  onChangeLocale: (next: Locale) => void;
  onOpenEnrol: () => void;
  drawerOpen: boolean;
  onDrawerOpenChange: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  locale,
  content,
  activeSection,
  onChangeLocale,
  onOpenEnrol,
  drawerOpen,
  onDrawerOpenChange,
}) => {
  const [scrollShadowOpacity, setScrollShadowOpacity] = useState(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const ratio = Math.max(0, Math.min(1, y / 40));
      setScrollShadowOpacity(ratio);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Manage drawer Escape, browser Back button, and focus trap
  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onDrawerOpenChange(false);
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const handlePopState = () => {
      onDrawerOpenChange(false);
    };

    // Push a lightweight state so browser Back closes the drawer cleanly
    const pushedHash = '#menu';
    if (window.location.hash !== pushedHash) {
      window.history.pushState({ hecmMenu: true }, '', window.location.pathname + window.location.search + window.location.hash);
    }

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', handlePopState);

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handlePopState);
      menuButtonRef.current?.focus();
    };
  }, [drawerOpen, onDrawerOpenChange]);

  const shadowValue =
    scrollShadowOpacity > 0.01
      ? `0 2px 8px rgba(20, 24, 26, ${(0.12 * scrollShadowOpacity).toFixed(3)})`
      : 'none';

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[100] h-[88px] bg-white border-b border-[#14181A]/8 animate-header-in"
        style={{
          boxShadow: shadowValue,
          transitionProperty: 'box-shadow',
          transitionDuration: '150ms',
          transitionTimingFunction: 'var(--ease-encre)',
        }}
        {...(drawerOpen ? { inert: true as unknown as boolean } : {})}
      >
        <div className="h-full w-full px-[4.4%] flex items-center justify-between gap-8">
          {/* Zone 1: Brand mark */}
          <a
            href="#hero"
            aria-label="HECM — École Leader"
            className="inline-flex items-center shrink-0 rounded focus-ring-light min-h-[44px]"
          >
            <HecmLogo />
          </a>

          {/* Zone 2: Centered single-line navigation */}
          <nav
            aria-label={locale === 'fr' ? 'Navigation principale' : 'Primary navigation'}
            className="hidden lg:flex items-center justify-center gap-7"
          >
            {content.navItems.map((item, idx) => {
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className="nav-link-underline text-[15px] font-medium text-[#14181A] hover:text-[#00743A] whitespace-nowrap shrink-0 py-2 focus-ring-light"
                  style={{
                    animation: `hero-fade-in 300ms var(--ease-sceau) ${idx * 60}ms both`,
                    transitionProperty: 'color',
                    transitionDuration: '200ms',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language switcher + Primary CTA + Mobile menu trigger */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div
              role="group"
              aria-label={content.langSwitchLabel}
              className="hidden sm:inline-flex items-center text-[14px] font-medium text-[#4A524E]"
            >
              <button
                type="button"
                onClick={() => onChangeLocale('fr')}
                aria-pressed={locale === 'fr'}
                className={`px-2 py-2 min-h-[44px] min-w-[36px] rounded cursor-pointer focus-ring-light ${
                  locale === 'fr'
                    ? 'text-[#14181A] font-semibold underline decoration-[#00743A] decoration-2 underline-offset-4'
                    : 'text-[#4A524E] hover:text-[#14181A]'
                }`}
                style={{ transitionProperty: 'color', transitionDuration: '200ms' }}
              >
                FR
              </button>
              <span aria-hidden="true" className="text-[#14181A]/25 select-none">
                |
              </span>
              <button
                type="button"
                onClick={() => onChangeLocale('en')}
                aria-pressed={locale === 'en'}
                className={`px-2 py-2 min-h-[44px] min-w-[36px] rounded cursor-pointer focus-ring-light ${
                  locale === 'en'
                    ? 'text-[#14181A] font-semibold underline decoration-[#00743A] decoration-2 underline-offset-4'
                    : 'text-[#4A524E] hover:text-[#14181A]'
                }`}
                style={{ transitionProperty: 'color', transitionDuration: '200ms' }}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenEnrol}
              className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white text-[15px] font-semibold px-5 py-2.5 min-h-[44px] rounded whitespace-nowrap shrink-0 cursor-pointer focus-ring-light"
            >
              {content.enrolCta}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => onDrawerOpenChange(true)}
              aria-label={content.openMenuLabel}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded text-[#14181A] hover:bg-[#F6F3EC] cursor-pointer focus-ring-light"
              style={{ transitionProperty: 'background-color', transitionDuration: '200ms' }}
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop + Panel (z-300) */}
      <div
        className={`fixed inset-0 z-[300] lg:hidden ${
          drawerOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
        aria-hidden={!drawerOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => onDrawerOpenChange(false)}
          className="fixed inset-0 bg-[#14181A]"
          style={{
            opacity: drawerOpen ? 0.5 : 0,
            transitionProperty: 'opacity',
            transitionDuration: '250ms',
            transitionTimingFunction: 'var(--ease-encre)',
          }}
        />

        {/* Right Drawer */}
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label={locale === 'fr' ? 'Menu mobile' : 'Mobile navigation'}
          className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
          style={{
            transform: drawerOpen ? 'translateX(0)' : 'translateX(100%)',
            transitionProperty: 'transform',
            transitionDuration: drawerOpen ? '350ms' : '200ms',
            transitionTimingFunction: drawerOpen ? 'var(--ease-sceau)' : 'var(--ease-encre)',
          }}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#14181A]/10">
              <HecmLogo compact />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => onDrawerOpenChange(false)}
                aria-label={content.closeMenuLabel}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded text-[#14181A] hover:bg-[#F6F3EC] cursor-pointer focus-ring-light"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navigation mobile" className="mt-6 flex flex-col gap-1">
              {content.navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => onDrawerOpenChange(false)}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                  className="flex items-center justify-between min-h-[48px] px-3 rounded text-[18px] font-medium text-[#14181A] hover:bg-[#F6F3EC] hover:text-[#00743A] focus-ring-light"
                >
                  <span>{item.label}</span>
                  {item.note && (
                    <span className="text-[12px] text-[#4A524E]">
                      {locale === 'fr' ? 'À confirmer' : 'TBC'}
                    </span>
                  )}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#14181A]/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-[#4A524E]">
                {locale === 'fr' ? 'Langue' : 'Language'}
              </span>
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onChangeLocale('fr')}
                  aria-pressed={locale === 'fr'}
                  className={`min-h-[44px] min-w-[44px] px-3 rounded text-[15px] font-medium cursor-pointer focus-ring-light ${
                    locale === 'fr'
                      ? 'bg-[#0B2A1C] text-[#F6F3EC]'
                      : 'text-[#14181A] hover:bg-[#F6F3EC]'
                  }`}
                >
                  FR
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLocale('en')}
                  aria-pressed={locale === 'en'}
                  className={`min-h-[44px] min-w-[44px] px-3 rounded text-[15px] font-medium cursor-pointer focus-ring-light ${
                    locale === 'en'
                      ? 'bg-[#0B2A1C] text-[#F6F3EC]'
                      : 'text-[#14181A] hover:bg-[#F6F3EC]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onDrawerOpenChange(false);
                onOpenEnrol();
              }}
              className="btn-hecm w-full min-h-[48px] bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold rounded text-[16px] cursor-pointer focus-ring-light"
            >
              {content.enrolCta}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
