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
import { NewsPage } from './components/NewsPage';
import { Footer } from './components/Footer';
import { ActiveModal, Modals } from './components/Modals';
import { AppRoute, parseAppRoute } from './utils/newsRouter';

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

  const content = SITE_CONTENT[locale];

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Listen to browser Back/Forward history navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseAppRoute(window.location.pathname, window.location.search));
      setDrawerOpen(false);
      setModal(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Central SPA navigation helper supporting /, /#section, /actualites, and /actualites/<slug>
  const navigateTo = useCallback(
    (target: string) => {
      setDrawerOpen(false);

      // Handle hash targets like "/#formations" or "#formations"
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
      window.history.pushState({}, '', nextUrl);
      setRoute(parseAppRoute(pathnamePart, searchPart));
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [reducedMotion]
  );

  // Sync <html lang>, document <title>, description, og:meta, canonical, and article NewsArticle JSON-LD
  useEffect(() => {
    document.documentElement.lang = locale;

    const currentArticle =
      route.view === 'news-article'
        ? content.news.articles.find((a) => a.id === route.slug) ?? null
        : null;

    let pageTitle = content.meta.title;
    let pageDescription = content.meta.description;
    let ogImage = '/assets/share/og-hecm.jpg';

    if (route.view === 'news-index') {
      pageTitle = `${content.news.journalTitle} | HECM — École Leader`;
      pageDescription = content.news.journalSubtitle;
    } else if (route.view === 'news-article' && currentArticle) {
      pageTitle = `${currentArticle.title} | Actualités HECM`;
      pageDescription = currentArticle.excerpt;
      ogImage = currentArticle.imageSrc;
    } else if (route.view === 'news-article') {
      pageTitle = `${content.news.notFoundTitle} | Actualités HECM`;
    }

    document.title = pageTitle;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = value;
    };

    setMeta('meta[name="description"]', 'name', 'description', pageDescription);
    setMeta('meta[property="og:title"]', 'property', 'og:title', pageTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', pageDescription);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);

    const currentUrl =
      window.location.origin + window.location.pathname + window.location.search;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;
    setMeta('meta[property="og:url"]', 'property', 'og:url', currentUrl);

    // Article structured data
    const jsonLdId = 'hecm-article-jsonld';
    const existingScript = document.getElementById(jsonLdId);
    if (currentArticle) {
      const ld = existingScript ?? document.createElement('script');
      ld.id = jsonLdId;
      ld.setAttribute('type', 'application/ld+json');
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: currentArticle.title,
        description: currentArticle.excerpt,
        datePublished: currentArticle.isoDate,
        articleSection: currentArticle.category,
        image: currentArticle.imageSrc,
        author: {
          '@type': 'Organization',
          name: currentArticle.author,
        },
        publisher: {
          '@type': 'EducationalOrganization',
          name: 'HECM — École Leader',
          logo: {
            '@type': 'ImageObject',
            url: '/assets/brand/hecm-logo-officiel.png',
          },
        },
        mainEntityOfPage: currentUrl,
      });
      if (!existingScript) document.head.appendChild(ld);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [locale, route, content]);

  // Track visible section for header aria-current="page"
  useEffect(() => {
    if (route.view !== 'home') {
      setActiveSection('actualites');
      return;
    }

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
  }, [route]);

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
        forceSolid={route.view === 'news-article'}
        onNavigateTarget={navigateTo}
        onOpenEnrol={() => setModal({ type: 'enrol' })}
        drawerOpen={drawerOpen}
        onDrawerOpenChange={setDrawerOpen}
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
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
            />
          </>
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
