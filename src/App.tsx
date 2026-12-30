import { useCallback, useEffect, useState } from 'react';
import { Locale, SITE_CONTENT } from './i18n/content';
import { FORMATIONS_CATALOG } from './data/formationsCatalog';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PassportSection } from './components/PassportSection';
import { FormationsSection } from './components/FormationsSection';
import { FormationsPage } from './components/FormationsPage';
import { AdmissionsSection } from './components/AdmissionsSection';
import { AdmissionsPage } from './components/AdmissionsPage';
import { CampusSection } from './components/CampusSection';
import { CampusPage } from './components/CampusPage';
import { HeritageSection } from './components/HeritageSection';
import { InternationalPage } from './components/InternationalPage';
import { VoicesSection } from './components/VoicesSection';
import { NewsSection } from './components/NewsSection';
import { NewsPage } from './components/NewsPage';
import { Footer } from './components/Footer';
import { ActiveModal, Modals } from './components/Modals';
import { HolidayGreetingBanner } from './components/HolidayGreetingBanner';
import { HolidayConfettiCanvas } from './components/HolidayConfettiCanvas';
import { HolidayWishesModal } from './components/HolidayWishesModal';
import { AppRoute, parseAppRoute } from './utils/newsRouter';
import { buildRouteSeoMetadata } from './utils/seoMetadata';
import {
  getHolidayCopy,
  HolidayPreferences,
  isHolidaySeasonActive,
  loadHolidayPreferences,
  saveHolidayPreferences,
} from './utils/holidaySeason';

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return { view: 'home' };
  return parseAppRoute(window.location.pathname, window.location.search);
}

export default function App() {
  const locale: Locale = 'fr';
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [activeSection, setActiveSection] = useState<string>('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modal, setModal] = useState<ActiveModal>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [holidayPrefs, setHolidayPrefs] = useState<HolidayPreferences>(() =>
    loadHolidayPreferences()
  );
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);
  const [wishesCardOpen, setWishesCardOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());

  const content = SITE_CONTENT[locale];
  const holidaySeasonActive = isHolidaySeasonActive(currentDate);
  const holidayCopy = getHolidayCopy(currentDate);
  const holidayAnimationsActive =
    holidaySeasonActive && holidayPrefs.animationsEnabled && !reducedMotion;

  // Vérifie périodiquement la date pour désactiver automatiquement l’ambiance dès le 4 janvier
  useEffect(() => {
    const syncDate = () => setCurrentDate(new Date());
    const intervalId = window.setInterval(syncDate, 60_000);
    const onVisibilityChange = () => {
      if (!document.hidden) syncDate();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  // Ferme automatiquement la carte de vœux hors période festive
  useEffect(() => {
    if (!holidaySeasonActive && wishesCardOpen) {
      setWishesCardOpen(false);
    }
  }, [holidaySeasonActive, wishesCardOpen]);

  // Respecte dynamiquement la préférence système de réduction des animations
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Expose l’état festif sur <html> pour la lueur dorée au survol des boutons
  useEffect(() => {
    document.documentElement.dataset.holidayAnimations = holidayAnimationsActive
      ? 'true'
      : 'false';
  }, [holidayAnimationsActive]);

  const handleToggleHolidayAnimations = useCallback(() => {
    setHolidayPrefs((prev) => {
      const next: HolidayPreferences = {
        ...prev,
        animationsEnabled: !prev.animationsEnabled,
      };
      saveHolidayPreferences(next);
      return next;
    });
  }, []);

  const handleDismissHolidayBanner = useCallback(() => {
    setHolidayPrefs((prev) => {
      const next: HolidayPreferences = { ...prev, bannerDismissed: true };
      saveHolidayPreferences(next);
      return next;
    });
  }, []);

  const handleCelebrateNewYear = useCallback(() => {
    setConfettiBurstKey((k) => k + 1);
  }, []);

  // Écoute la navigation Précédent / Suivant de l’historique du navigateur
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseAppRoute(window.location.pathname, window.location.search));
      setDrawerOpen(false);
      setModal(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Défilement initial vers l’ancre éventuelle lors d’un accès direct (ex. /#histoire)
  useEffect(() => {
    const rawHash = window.location.hash.replace(/^#/, '');
    if (!rawHash) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(rawHash);
      if (el) {
        el.scrollIntoView({ behavior: 'auto' });
      }
    }, 80);
    return () => window.clearTimeout(t);
  }, []);

  // Helper central de navigation SPA gérant /, /#section, /formations* et /actualites*
  const navigateTo = useCallback(
    (target: string, options?: { preserveScroll?: boolean; replace?: boolean }) => {
      setDrawerOpen(false);

      const hashIndex = target.indexOf('#');
      if (hashIndex !== -1) {
        const pathPart = target.slice(0, hashIndex) || '/';
        const hashId = target.slice(hashIndex + 1);
        const nextRoute = parseAppRoute(pathPart, '');

        window.history.pushState({}, '', `${pathPart}#${hashId}`);
        setRoute(nextRoute);

        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            const el = document.getElementById(hashId);
            if (el) {
              el.scrollIntoView({
                behavior: reducedMotion ? 'auto' : 'smooth',
              });
            }
          });
        });
        return;
      }

      const [pathnamePart, searchPart = ''] = target.split('?');
      const nextUrl = searchPart ? `${pathnamePart}?${searchPart}` : pathnamePart;
      if (options?.replace) {
        window.history.replaceState({}, '', nextUrl);
      } else {
        window.history.pushState({}, '', nextUrl);
      }
      setRoute(parseAppRoute(pathnamePart, searchPart ? `?${searchPart}` : ''));
      if (!options?.preserveScroll) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [reducedMotion]
  );

  // Synchronise <html lang>, <title>, balises meta, OpenGraph/Twitter, canonical et JSON-LD
  useEffect(() => {
    document.documentElement.lang = locale;

    const seo = buildRouteSeoMetadata({
      route,
      content,
      formations: FORMATIONS_CATALOG,
    });

    document.title = seo.title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = value;
    };

    const removeMeta = (selector: string) => {
      document.querySelector<HTMLMetaElement>(selector)?.remove();
    };

    setMeta('meta[name="description"]', 'name', 'description', seo.description);
    setMeta('meta[name="robots"]', 'name', 'robots', seo.robots);

    setMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType);
    setMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonicalUrl);
    setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMeta('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', seo.ogImageAlt);
    removeMeta('meta[property="og:image:secure_url"]');

    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', seo.ogImage);
    setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', seo.ogImageAlt);

    if (seo.articleMeta) {
      setMeta(
        'meta[property="article:published_time"]',
        'property',
        'article:published_time',
        seo.articleMeta.publishedTime
      );
      setMeta(
        'meta[property="article:section"]',
        'property',
        'article:section',
        seo.articleMeta.section
      );
    } else {
      removeMeta('meta[property="article:published_time"]');
      removeMeta('meta[property="article:section"]');
    }

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = seo.canonicalUrl;

    const syncJsonLd = (id: string, payload: Record<string, unknown> | null) => {
      const existing = document.getElementById(id);
      if (payload) {
        const el = existing ?? document.createElement('script');
        el.id = id;
        el.setAttribute('type', 'application/ld+json');
        el.textContent = JSON.stringify(payload);
        if (!existing) document.head.appendChild(el);
      } else if (existing) {
        existing.remove();
      }
    };

    syncJsonLd('hecm-route-jsonld', seo.routeJsonLd);
    syncJsonLd('hecm-breadcrumb-jsonld', seo.breadcrumbJsonLd);
  }, [locale, route, content]);

  // Suit la section visible ou la sous-route active pour aria-current="page" dans l’en-tête
  useEffect(() => {
    if (route.view === 'news-index' || route.view === 'news-article') {
      setActiveSection('actualites');
      return;
    }
    if (route.view === 'formations-index' || route.view === 'formations-detail') {
      setActiveSection('formations');
      return;
    }
    if (route.view === 'admissions') {
      setActiveSection('admissions');
      return;
    }
    if (route.view === 'campus') {
      setActiveSection('campus');
      return;
    }
    if (route.view === 'international') {
      setActiveSection('international');
      return;
    }

    const sectionIds = ['hero', 'formations', 'admissions', 'campus', 'histoire', 'passeport', 'actualites'];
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
            else if (id === 'histoire') setActiveSection('campus');
            else setActiveSection(id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  // Masquage automatique de la notification temporaire
  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 5000);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const isOverlayOpen = drawerOpen || modal !== null || wishesCardOpen;
  const isDetailWhiteHeader =
    route.view === 'news-article' ||
    route.view === 'formations-detail' ||
    route.view === 'admissions';

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#14181A]">
      {/* Premier élément du DOM : lien d’évitement accessible */}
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
        forceSolid={isDetailWhiteHeader}
        onNavigateTarget={navigateTo}
        onOpenEnrol={() => setModal({ type: 'enrol' })}
        drawerOpen={drawerOpen}
        onDrawerOpenChange={setDrawerOpen}
        holidayGarlandActive={holidaySeasonActive && holidayPrefs.animationsEnabled}
        reducedMotion={reducedMotion}
      />

      <main
        id="main-content"
        className="flex-1"
        {...(isOverlayOpen ? { inert: true as unknown as boolean } : {})}
      >
        {route.view === 'home' ? (
          <>
            <Hero
              content={content.hero}
              onOpenEnrol={() => setModal({ type: 'enrol' })}
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
              holidaySparklesActive={
                holidaySeasonActive && holidayPrefs.animationsEnabled
              }
            />

            {holidaySeasonActive && !holidayPrefs.bannerDismissed && (
              <HolidayGreetingBanner
                copy={holidayCopy}
                animationsEnabled={holidayPrefs.animationsEnabled}
                celebrated={confettiBurstKey > 0}
                onToggleAnimations={handleToggleHolidayAnimations}
                onCelebrate={handleCelebrateNewYear}
                onOpenCard={() => setWishesCardOpen(true)}
                onDismiss={handleDismissHolidayBanner}
              />
            )}

            <PassportSection
              content={content.passport}
              onOpenEnrol={() => setModal({ type: 'enrol' })}
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
            />

            <FormationsSection
              content={content.formations}
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
            />

            <AdmissionsSection
              content={content.admissions}
              onOpenEnrol={() => setModal({ type: 'enrol' })}
              onOpenAdviser={() => setModal({ type: 'adviser' })}
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
            />

            <CampusSection
              content={content.campus}
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
            />

            <HeritageSection
              sectionId="histoire"
              reducedMotion={reducedMotion}
              showTimeline={false}
            />

            <VoicesSection
              content={content.voices}
              onOpenVideo={(video) => setModal({ type: 'video', video })}
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
            />

            <NewsSection
              content={content.news}
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
            />
          </>
        ) : route.view === 'admissions' ? (
          <AdmissionsPage
            locale={locale}
            content={content.admissions}
            modalLabels={content.modals}
            campuses={content.campus.items}
            onNavigate={navigateTo}
            onOpenAdviser={() => setModal({ type: 'adviser' })}
            onNotify={(msg) => setToastMessage(msg)}
          />
        ) : route.view === 'campus' ? (
          <CampusPage
            campusContent={content.campus}
            voicesContent={content.voices}
            onNavigate={navigateTo}
            onOpenEnrol={() => setModal({ type: 'enrol' })}
            reducedMotion={reducedMotion}
          />
        ) : route.view === 'international' ? (
          <InternationalPage
            passportContent={content.passport}
            voicesContent={content.voices}
            onNavigate={navigateTo}
            onOpenEnrol={(defaultCycle) =>
              setModal({ type: 'enrol', defaultCycle })
            }
          />
        ) : route.view === 'formations-index' || route.view === 'formations-detail' ? (
          <FormationsPage
            mode={route.view === 'formations-index' ? 'index' : 'detail'}
            activeCycle={route.view === 'formations-index' ? route.cycle : undefined}
            activeDomain={route.view === 'formations-index' ? route.domain : undefined}
            slug={route.view === 'formations-detail' ? route.slug : undefined}
            onNavigate={navigateTo}
            onOpenEnrol={(defaultCycle) =>
              setModal({ type: 'enrol', defaultCycle })
            }
            onOpenAdviser={() => setModal({ type: 'adviser' })}
            reducedMotion={reducedMotion}
          />
        ) : (
          <NewsPage
            content={content.news}
            mode={route.view === 'news-index' ? 'index' : 'article'}
            activeCategory={route.view === 'news-index' ? route.category : undefined}
            slug={route.view === 'news-article' ? route.slug : undefined}
            onNavigate={navigateTo}
            onOpenEnrol={() => setModal({ type: 'enrol' })}
            onOpenAdviser={() => setModal({ type: 'adviser' })}
            reducedMotion={reducedMotion}
          />
        )}
      </main>

      <div {...(isOverlayOpen ? { inert: true as unknown as boolean } : {})}>
        <Footer
          content={content.footer}
          onNavigateTarget={navigateTo}
          onOpenEnrol={() => setModal({ type: 'enrol' })}
          onOpenAdviser={() => setModal({ type: 'adviser' })}
          onOpenLegal={(kind) => setModal({ type: 'legal', kind })}
          holidayActive={holidaySeasonActive}
          holidayAnimationsEnabled={holidayPrefs.animationsEnabled}
          reducedMotion={reducedMotion}
          onToggleHolidayAnimations={handleToggleHolidayAnimations}
          onOpenHolidayCard={() => setWishesCardOpen(true)}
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

      <HolidayWishesModal
        open={holidaySeasonActive && wishesCardOpen}
        copy={holidayCopy}
        reducedMotion={reducedMotion}
        onClose={() => setWishesCardOpen(false)}
        onCelebrate={handleCelebrateNewYear}
        onOpenEnrol={() => setModal({ type: 'enrol' })}
      />

      <HolidayConfettiCanvas
        burstKey={holidaySeasonActive ? confettiBurstKey : 0}
        reducedMotion={reducedMotion}
      />

      {/* Notification aria-live polie (z-400) */}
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
