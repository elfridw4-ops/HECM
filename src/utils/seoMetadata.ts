import type { FormationTrack } from '../data/formationsCatalog';
import type { SiteContent } from '../i18n/content';
import {
  ALL_FORMATIONS_CYCLE,
  ALL_FORMATIONS_DOMAIN,
  buildFormationsUrl,
} from './formationsRouter';
import { ALL_NEWS_CATEGORY, AppRoute, buildNewsUrl } from './newsRouter';

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  articleMeta: {
    publishedTime: string;
    section: string;
    author: string;
  } | null;
  breadcrumbJsonLd: Record<string, unknown> | null;
  routeJsonLd: Record<string, unknown> | null;
}

export interface SocialShareTargets {
  whatsapp: string;
  linkedin: string;
  facebook: string;
  x: string;
  email: string;
}

const DEFAULT_OG_IMAGE_PATH = '/assets/share/og-hecm.jpg';

/** Normalise les chemins internes en URL relatives à la racine, indépendantes du domaine final */
export function normalizeRelativeUrl(path: string): string {
  if (!path) return '/';
  return path.startsWith('/') ? path : `/${path}`;
}

/** Génère les liens encodés de partage pour les principaux réseaux sociaux */
export function buildSocialShareTargets(params: {
  url: string;
  title: string;
  summary?: string;
}): SocialShareTargets {
  const cleanUrl = params.url.trim();
  const cleanTitle = params.title.trim();
  const cleanSummary = params.summary?.trim() || '';
  const textWithUrl = cleanSummary
    ? `${cleanTitle} — ${cleanSummary} ${cleanUrl}`
    : `${cleanTitle} ${cleanUrl}`;

  return {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(textWithUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(cleanUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(cleanUrl)}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(cleanTitle)}&url=${encodeURIComponent(cleanUrl)}&via=hecmofficiel`,
    email: `mailto:?subject=${encodeURIComponent(cleanTitle)}&body=${encodeURIComponent(textWithUrl)}`,
  };
}

function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: normalizeRelativeUrl(entry.path),
    })),
  };
}

/** Calcule les métadonnées SEO, OpenGraph, Twitter et données structurées JSON-LD relatives au domaine */
export function buildRouteSeoMetadata(params: {
  route: AppRoute;
  content: SiteContent;
  formations: readonly FormationTrack[];
}): RouteSeoMetadata {
  const { route, content, formations } = params;

  const licenceCount = formations.filter((f) => f.cycle === 'Licence (BAC+3)').length;
  const masterCount = formations.filter((f) => f.cycle === 'Master (BAC+5)').length;

  let title = content.meta.title;
  let description = content.meta.description;
  let canonicalPath = '/';
  let robots = 'index, follow, max-image-preview:large, max-snippet:-1';
  let ogType: 'website' | 'article' = 'website';
  let ogImagePath = DEFAULT_OG_IMAGE_PATH;
  let ogImageAlt = `HECM — École Leader : Commencez ici. Continuez partout. 10 campus au Bénin, ${licenceCount} Licences et ${masterCount} Masters.`;
  let articleMeta: RouteSeoMetadata['articleMeta'] = null;
  let breadcrumbItems: Array<{ name: string; path: string }> | null = null;
  let routeJsonLd: Record<string, unknown> | null = null;

  if (route.view === 'formations-index') {
    const cycleFilter = route.cycle && route.cycle !== ALL_FORMATIONS_CYCLE ? route.cycle : '';
    const domainFilter =
      route.domain && route.domain !== ALL_FORMATIONS_DOMAIN ? route.domain : '';

    canonicalPath = buildFormationsUrl(undefined, route.cycle, route.domain);
    ogImagePath = '/assets/campus/abomey-calavi.jpg';
    ogImageAlt = `Campus HECM Abomey-Calavi — ${licenceCount} Licences, ${masterCount} spécialités de Master, mobilité 1‑2‑1 et e-learning`;

    if (cycleFilter && domainFilter) {
      title = `${cycleFilter} · ${domainFilter} | Formations HECM`;
      description = `Découvrez nos parcours ${cycleFilter} en ${domainFilter} à HECM Bénin : conditions d’accès, débouchés et pré-inscription en ligne.`;
    } else if (cycleFilter) {
      title = `${cycleFilter} | Filières & Formations HECM`;
      description = `Consultez le répertoire officiel HECM pour le cycle ${cycleFilter} : programmes LMD (MESRS / CAMES), campus et barème officiel.`;
    } else if (domainFilter) {
      title = `${domainFilter} | Filières & Formations HECM`;
      description = `Toutes les formations HECM dans le domaine ${domainFilter} en Licence (BAC+3) et Master (BAC+5) sur nos 10 campus au Bénin.`;
    } else {
      title = `Filières & Formations HECM | ${licenceCount} Licences & ${masterCount} Masters`;
      description = `${licenceCount} Licences professionnelles, ${masterCount} Masters, mobilité 1‑2‑1 Chine et formation à distance sur hecm-elearning.net et nos 10 campus au Bénin.`;
    }

    breadcrumbItems = [
      { name: 'Accueil', path: '/' },
      { name: 'Formations', path: '/formations' },
    ];

    routeJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url: normalizeRelativeUrl(canonicalPath),
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: formations.length,
        itemListElement: formations.map((f, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `${f.code} — ${f.title}`,
          url: normalizeRelativeUrl(buildFormationsUrl(f.slug)),
        })),
      },
    };
  } else if (route.view === 'formations-detail') {
    const track = formations.find((f) => f.slug === route.slug) ?? null;
    if (track) {
      canonicalPath = buildFormationsUrl(track.slug);
      title = `${track.code} — ${track.title} | HECM`;
      description = track.excerpt;
      ogImagePath = track.imageSrc;
      ogImageAlt = track.altText;

      breadcrumbItems = [
        { name: 'Accueil', path: '/' },
        { name: 'Formations', path: '/formations' },
        { name: `${track.code} — ${track.title}`, path: canonicalPath },
      ];

      routeJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Course',
        courseCode: track.code,
        name: track.title,
        description: track.excerpt,
        educationalCredentialAwarded: track.cycle,
        timeRequired: track.duration,
        inLanguage: 'fr',
        image: normalizeRelativeUrl(track.imageSrc),
        provider: {
          '@type': 'EducationalOrganization',
          name: 'HECM — École Leader',
          url: '/',
        },
        mainEntityOfPage: normalizeRelativeUrl(canonicalPath),
      };
    } else {
      canonicalPath = '/formations';
      robots = 'noindex, follow';
      title = 'Filière introuvable | Formations HECM';
      breadcrumbItems = [
        { name: 'Accueil', path: '/' },
        { name: 'Formations', path: '/formations' },
      ];
    }
  } else if (route.view === 'admissions') {
    canonicalPath = '/admissions';
    title = 'Admissions, Scolarité & Calendrier 2026–2027 | HECM — École Leader';
    description =
      'Calendrier officiel de rentrée 2026–2027, droits d’inscription (35 000 à 85 000 F CFA), barèmes L1/L2, L3 et Master M1/M2 en 3 tranches et pièces justificatives.';
    ogImagePath = '/assets/passeport/etape-04-carriere.jpg';
    ogImageAlt = 'Cérémonie académique HECM — Admissions et rentrée universitaire';

    breadcrumbItems = [
      { name: 'Accueil', path: '/' },
      { name: 'Admissions', path: '/admissions' },
    ];

    routeJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Quels sont les frais d’inscription à HECM Bénin ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: content.admissions.feeValue,
          },
        },
        {
          '@type': 'Question',
          name: 'Quelles sont les étapes pour s’inscrire à HECM ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: content.admissions.steps
              .map((s) => `${s.num}. ${s.title} ${s.description}`)
              .join(' '),
          },
        },
        {
          '@type': 'Question',
          name: 'Comment déposer une inscription en ligne ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Vous pouvez soumettre votre pré-inscription directement sur le site ou via le portail officiel ${content.admissions.portalUrl} et joindre la scolarité au ${content.admissions.contactPhone}.`,
          },
        },
      ],
    };
  } else if (route.view === 'campus') {
    canonicalPath = '/campus';
    title = 'Les 10 Campus au Bénin | HECM — École Leader';
    description =
      'Explorez nos 10 campus de Cotonou Jéricho à Kandi : galeries photos, carte interactive du Bénin et lignes téléphoniques directes.';
    ogImagePath = '/assets/campus/jericho.jpg';
    ogImageAlt = 'Campus siège HECM Jéricho à Cotonou au Bénin';

    breadcrumbItems = [
      { name: 'Accueil', path: '/' },
      { name: 'Les 10 campus', path: '/campus' },
    ];

    routeJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url: normalizeRelativeUrl(canonicalPath),
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: content.campus.items.length,
        itemListElement: content.campus.items.map((c, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Place',
            name: c.name,
            address: {
              '@type': 'PostalAddress',
              streetAddress: c.address,
              addressLocality: c.city,
              addressCountry: 'BJ',
            },
            ...(c.phone ? { telephone: c.phone } : {}),
            ...(c.imageSrc ? { image: normalizeRelativeUrl(c.imageSrc) } : {}),
          },
        })),
      },
    };
  } else if (route.view === 'international') {
    canonicalPath = '/international';
    title = 'International, Partenaires & Stages | Passeport HECM';
    description =
      'Découvrez le Passeport HECM, les partenariats (Shandong, ESDES Lyon, Collège Ellis, ANPE, Orabank, CCIB, Bookconekt) et les terrains de stages déjà réalisés.';
    ogImagePath = '/assets/passeport/etape-03-mobilite.jpg';
    ogImageAlt =
      'Première cohorte béninoise de HECM sélectionnée pour le programme 1‑2‑1 vers Shandong en Chine';

    breadcrumbItems = [
      { name: 'Accueil', path: '/' },
      { name: 'International & Passeport', path: '/international' },
    ];

    routeJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOccupationalProgram',
      name: 'Passeport HECM & Programme de Mobilité 1‑2‑1 Chine',
      description,
      programType: 'Mobilité internationale et professionnalisation LMD',
      provider: {
        '@type': 'EducationalOrganization',
        name: 'HECM — École Leader',
        url: '/',
      },
      url: normalizeRelativeUrl(canonicalPath),
    };
  } else if (route.view === 'news-index') {
    const categoryFilter =
      route.category && route.category !== ALL_NEWS_CATEGORY ? route.category : '';
    canonicalPath = buildNewsUrl(undefined, route.category);
    ogImagePath = '/assets/actualites/24eme-edition-soiree-hecm.jpg';
    ogImageAlt = 'Le Journal de HECM — Dépêches officielles et vie étudiante';

    if (categoryFilter) {
      title = `${categoryFilter} | ${content.news.journalTitle}`;
      description = `Retrouvez toutes les dépêches officielles HECM de la rubrique ${categoryFilter} : campus, partenariats et vie académique.`;
    } else {
      title = `${content.news.journalTitle} | HECM — École Leader`;
      description = content.news.journalSubtitle;
    }

    breadcrumbItems = [
      { name: 'Accueil', path: '/' },
      { name: 'Actualités', path: '/actualites' },
    ];

    routeJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: content.news.journalTitle,
      description,
      url: normalizeRelativeUrl(canonicalPath),
      blogPost: content.news.articles.map((article) => ({
        '@type': 'BlogPosting',
        headline: article.title,
        datePublished: article.isoDate,
        url: normalizeRelativeUrl(buildNewsUrl(article.id)),
        image: normalizeRelativeUrl(article.imageSrc),
      })),
    };
  } else if (route.view === 'news-article') {
    const article = content.news.articles.find((a) => a.id === route.slug) ?? null;
    if (article) {
      canonicalPath = buildNewsUrl(article.id);
      title = `${article.title} | Actualités HECM`;
      description = article.excerpt;
      ogType = 'article';
      ogImagePath = article.imageSrc;
      ogImageAlt = article.altText;
      articleMeta = {
        publishedTime: article.isoDate,
        section: article.category,
        author: article.author,
      };

      breadcrumbItems = [
        { name: 'Accueil', path: '/' },
        { name: 'Actualités', path: '/actualites' },
        { name: article.title, path: canonicalPath },
      ];

      routeJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: article.title,
        description: article.excerpt,
        datePublished: article.isoDate,
        articleSection: article.category,
        image: normalizeRelativeUrl(article.imageSrc),
        author: {
          '@type': 'Organization',
          name: article.author,
        },
        publisher: {
          '@type': 'EducationalOrganization',
          name: 'HECM — École Leader',
          logo: {
            '@type': 'ImageObject',
            url: '/assets/brand/hecm-logo-officiel.png',
          },
        },
        mainEntityOfPage: normalizeRelativeUrl(canonicalPath),
      };
    } else {
      canonicalPath = '/actualites';
      robots = 'noindex, follow';
      title = `${content.news.notFoundTitle} | Actualités HECM`;
      breadcrumbItems = [
        { name: 'Accueil', path: '/' },
        { name: 'Actualités', path: '/actualites' },
      ];
    }
  }

  return {
    title,
    description,
    canonicalUrl: normalizeRelativeUrl(canonicalPath),
    robots,
    ogType,
    ogImage: normalizeRelativeUrl(ogImagePath),
    ogImageAlt,
    articleMeta,
    breadcrumbJsonLd: breadcrumbItems ? buildBreadcrumbJsonLd(breadcrumbItems) : null,
    routeJsonLd,
  };
}
