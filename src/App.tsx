import { useCallback, useEffect, useState } from 'react';
import { Locale, SITE_CONTENT } from './i18n/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PassportSection } from './components/PassportSection';
import { FormationsSection } from './components/FormationsSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { CampusSection } from './components/CampusSection';
import { VoicesSection } from './components/VoicesSection';
import { NewsSection } from './components/NewsSection';
import { Footer } from './components/Footer';
import { ActiveModal, Modals } from './components/Modals';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'fr';
  const params = new URLSearchParams(window.location.search);
  const q = params.get('lang');
  if (q === 'en' || q === 'fr') return q;
  return 'fr';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [activeSection, setActiveSection] = useState<string>('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modal, setModal] = useState<ActiveModal>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const content = SITE_CONTENT[locale];

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sync <html lang> and document <title> with active locale
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.meta.title;
  }, [locale, content.meta.title]);

  // Persist locale in URL (?lang=)
  const handleChangeLocale = useCallback((next: Locale) => {
    setLocale(next);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState({}, '', url.toString());
  }, []);

  // Track visible section for header aria-current="page"
  useEffect(() => {
    const sectionIds = ['hero', 'formations', 'admissions', 'campus', 'passeport', 'actualites'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === 'hero') setActiveSection('');
            else if (id === 'passeport') setActiveSection('international');
            else setActiveSection(id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Auto-dismiss live toast
  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 5000);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const isOverlayOpen = drawerOpen || modal !== null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#14181A]">
      {/* First element in DOM: accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[500] focus:bg-[#0B2A1C] focus:text-[#F6F3EC] focus:px-4 focus:py-2.5 focus:rounded focus:shadow-lg focus:outline-2 focus:outline-[#F6F3EC]"
      >
        {content.header.skipToContent}
      </a>

      <Header
        locale={locale}
        content={content.header}
        activeSection={activeSection}
        onChangeLocale={handleChangeLocale}
        onOpenEnrol={() => setModal({ type: 'enrol' })}
        drawerOpen={drawerOpen}
        onDrawerOpenChange={setDrawerOpen}
      />

      <main
        id="main-content"
        className="flex-1"
        {...(isOverlayOpen ? { inert: true as unknown as boolean } : {})}
      >
        <Hero
          content={content.hero}
          onOpenEnrol={() => setModal({ type: 'enrol' })}
          reducedMotion={reducedMotion}
        />

        <PassportSection
          content={content.passport}
          onOpenEnrol={() => setModal({ type: 'enrol' })}
          reducedMotion={reducedMotion}
        />

        <FormationsSection
          content={content.formations}
          onSelectProgramme={(programme) => setModal({ type: 'programme', programme })}
          reducedMotion={reducedMotion}
        />

        <AdmissionsSection
          content={content.admissions}
          onOpenEnrol={() => setModal({ type: 'enrol' })}
          onOpenAdviser={() => setModal({ type: 'adviser' })}
          reducedMotion={reducedMotion}
        />

        <CampusSection
          content={content.campus}
          reducedMotion={reducedMotion}
        />

        <VoicesSection
          content={content.voices}
          onOpenVideo={(video) => setModal({ type: 'video', video })}
          reducedMotion={reducedMotion}
        />

        <NewsSection
          content={content.news}
          onOpenArticle={(article) => setModal({ type: 'article', article })}
          reducedMotion={reducedMotion}
        />
      </main>

      <div {...(isOverlayOpen ? { inert: true as unknown as boolean } : {})}>
        <Footer
          locale={locale}
          content={content.footer}
          onChangeLocale={handleChangeLocale}
          onOpenEnrol={() => setModal({ type: 'enrol' })}
          onOpenAdviser={() => setModal({ type: 'adviser' })}
          onOpenLegal={(kind) => setModal({ type: 'legal', kind })}
        />
      </div>

      <Modals
        modal={modal}
        locale={locale}
        content={content}
        campuses={content.campus.items}
        onClose={() => setModal(null)}
        onSwitchToEnrol={(defaultCycle) =>
          setModal({ type: 'enrol', defaultCycle })
        }
        onNotify={(msg) => setToastMessage(msg)}
      />

      {/* Polite aria-live toast notification (z-400) */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-5 right-5 z-[400] max-w-sm pointer-events-none"
      >
        {toastMessage && (
          <div className="pointer-events-auto bg-[#0B2A1C] text-[#F6F3EC] border border-[#F6F3EC]/25 shadow-xl rounded-sm px-4 py-3 text-[15px]">
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
}
