import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Locale, SiteContent } from '../i18n/content';
import { HecmLogo } from './HecmLogo';
import { HolidayGarland } from './HolidayGarland';

interface HeaderProps {
  locale: Locale;
  content: SiteContent['header'];
  activeSection: string;
  forceSolid?: boolean;
  onNavigateTarget?: (target: string) => void;
  onOpenEnrol: () => void;
  drawerOpen: boolean;
  onDrawerOpenChange: (open: boolean) => void;
  holidayGarlandActive?: boolean;
  reducedMotion?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  locale,
  content,
  activeSection,
  forceSolid = false,
  onNavigateTarget,
  onOpenEnrol,
  drawerOpen,
  onDrawerOpenChange,
  holidayGarlandActive = false,
  reducedMotion = false,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Gère la touche Échap, le bouton Retour du navigateur et le piège de focus du tiroir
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

    const pushedHash = '#menu';
    if (window.location.hash !== pushedHash) {
      window.history.pushState(
        { hecmMenu: true },
        '',
        window.location.pathname + window.location.search + window.location.hash
      );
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

  const resolveHref = (item: SiteContent['header']['navItems'][number]) => {
    if (item.id === 'actualites') return '/actualites';
    if (item.id === 'formations') return '/formations';
    if (item.id === 'admissions') return '/admissions';
    if (item.id === 'campus') return '/campus';
    if (item.id === 'international') return '/international';
    return `/${item.href}`;
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    if (
      !onNavigateTarget ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    onNavigateTarget(target);
  };

  const showGlassBar = isScrolled || forceSolid;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] h-[88px] border-b animate-header-in ${
          showGlassBar
            ? 'header-scrolled-glass shadow-[0_6px_24px_rgba(11,42,28,0.28)]'
            : 'bg-transparent border-transparent'
        }`}
        style={{
          transitionProperty: 'background-color, border-color, box-shadow',
          transitionDuration: '220ms',
          transitionTimingFunction: 'var(--ease-encre)',
        }}
        {...(drawerOpen ? { inert: true as unknown as boolean } : {})}
      >
        <div className="h-full w-full px-[4.4%] flex items-center justify-between gap-8">
          {/* Zone 1 : logo de l’école */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            aria-label="HECM — École Leader, accueil"
            className="inline-flex items-center shrink-0 rounded focus-ring-dark min-h-[44px]"
          >
            <HecmLogo />
          </a>

          {/* Zone 2 : navigation centrée sur une ligne */}
          <nav
            aria-label={locale === 'fr' ? 'Navigation principale' : 'Primary navigation'}
            className="hidden lg:flex items-center justify-center gap-7"
          >
            {content.navItems.map((item, idx) => {
              const isCurrent = activeSection === item.id;
              const target = resolveHref(item);
              return (
                <a
                  key={item.id}
                  href={target}
                  onClick={(e) => handleNavClick(e, target)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className="nav-link-underline text-[15px] font-medium text-[#F6F3EC] hover:text-white whitespace-nowrap shrink-0 py-2 focus-ring-dark [text-shadow:0_1px_10px_rgba(11,42,28,0.65)]"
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

          {/* Zone 3 : bouton principal et ouverture du menu mobile */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenEnrol}
              className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white text-[15px] font-semibold px-5 py-2.5 min-h-[44px] rounded whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-ring-dark"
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
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded text-[#F6F3EC] hover:bg-[#F6F3EC]/12 cursor-pointer focus-ring-dark drop-shadow-[0_1px_6px_rgba(11,42,28,0.75)]"
              style={{ transitionProperty: 'background-color', transitionDuration: '200ms' }}
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
        <HolidayGarland active={holidayGarlandActive} reducedMotion={reducedMotion} />
      </header>

      {/* Voile et tiroir de navigation mobile (z-300) */}
      <div
        className={`fixed inset-0 z-[300] lg:hidden ${
          drawerOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
        aria-hidden={!drawerOpen}
      >
        {/* Voile d’arrière-plan */}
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

        {/* Panneau latéral droit */}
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
              {content.navItems.map((item) => {
                const target = resolveHref(item);
                return (
                  <a
                    key={item.id}
                    href={target}
                    onClick={(e) => {
                      onDrawerOpenChange(false);
                      handleNavClick(e, target);
                    }}
                    aria-current={activeSection === item.id ? 'page' : undefined}
                    className="flex items-center justify-between min-h-[48px] px-3 rounded text-[18px] font-medium text-[#14181A] hover:bg-[#F6F3EC] hover:text-[#00743A] focus-ring-light"
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#14181A]/10">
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
