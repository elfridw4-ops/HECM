import type { NewsArticleData } from '../i18n/content';
import {
  ALL_FORMATIONS_CYCLE,
  ALL_FORMATIONS_DOMAIN,
} from './formationsRouter';

export const ALL_NEWS_CATEGORY = 'Toutes';

export type AppRoute =
  | { view: 'home' }
  | { view: 'admissions' }
  | { view: 'campus' }
  | { view: 'international' }
  | { view: 'news-index'; category: string }
  | { view: 'news-article'; slug: string }
  | { view: 'formations-index'; cycle: string; domain: string }
  | { view: 'formations-detail'; slug: string };

/** Normalize a URL pathname + query search into an application route */
export function parseAppRoute(pathname: string, search = ''): AppRoute {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';

  if (cleanPath === '/admissions') {
    return { view: 'admissions' };
  }

  if (cleanPath === '/campus') {
    return { view: 'campus' };
  }

  if (cleanPath === '/international') {
    return { view: 'international' };
  }

  if (cleanPath === '/actualites') {
    const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
    const rawCat = params.get('categorie')?.trim() ?? '';
    return {
      view: 'news-index',
      category: rawCat || ALL_NEWS_CATEGORY,
    };
  }

  if (cleanPath.startsWith('/actualites/')) {
    const rawSlug = cleanPath.slice('/actualites/'.length);
    if (!rawSlug) {
      return { view: 'news-index', category: ALL_NEWS_CATEGORY };
    }
    let decodedSlug = rawSlug;
    try {
      decodedSlug = decodeURIComponent(rawSlug);
    } catch {
      decodedSlug = rawSlug;
    }
    return {
      view: 'news-article',
      slug: decodedSlug,
    };
  }

  if (cleanPath === '/formations') {
    const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
    const rawCycle = params.get('cycle')?.trim() ?? '';
    const rawDomain = params.get('domaine')?.trim() ?? '';
    return {
      view: 'formations-index',
      cycle: rawCycle || ALL_FORMATIONS_CYCLE,
      domain: rawDomain || ALL_FORMATIONS_DOMAIN,
    };
  }

  if (cleanPath.startsWith('/formations/')) {
    const rawSlug = cleanPath.slice('/formations/'.length);
    if (!rawSlug) {
      return {
        view: 'formations-index',
        cycle: ALL_FORMATIONS_CYCLE,
        domain: ALL_FORMATIONS_DOMAIN,
      };
    }
    let decodedSlug = rawSlug;
    try {
      decodedSlug = decodeURIComponent(rawSlug);
    } catch {
      decodedSlug = rawSlug;
    }
    return {
      view: 'formations-detail',
      slug: decodedSlug,
    };
  }

  return { view: 'home' };
}

/** Build a canonical root-relative URL for the journal index or a specific article */
export function buildNewsUrl(slug?: string, category?: string): string {
  if (slug) {
    return `/actualites/${encodeURIComponent(slug)}`;
  }
  if (category && category !== ALL_NEWS_CATEGORY) {
    return `/actualites?categorie=${encodeURIComponent(category)}`;
  }
  return '/actualites';
}

/** Extract unique editorial categories in display order */
export function getNewsCategories(articles: readonly NewsArticleData[]): string[] {
  const seen = new Set<string>();
  const categories: string[] = [ALL_NEWS_CATEGORY];
  for (const article of articles) {
    if (article.category && !seen.has(article.category)) {
      seen.add(article.category);
      categories.push(article.category);
    }
  }
  return categories;
}

/** Filter journal dispatches by selected category */
export function filterNewsArticles(
  articles: readonly NewsArticleData[],
  category: string
): NewsArticleData[] {
  if (!category || category === ALL_NEWS_CATEGORY) {
    return [...articles];
  }
  return articles.filter((article) => article.category === category);
}

/** Return neighboring dispatches and up to 3 related articles for editorial continuity */
export function getAdjacentArticles(
  articles: readonly NewsArticleData[],
  currentId: string
): {
  previous: NewsArticleData | null;
  next: NewsArticleData | null;
  related: NewsArticleData[];
} {
  const idx = articles.findIndex((a) => a.id === currentId);
  if (idx === -1) {
    return { previous: null, next: null, related: articles.slice(0, 3) };
  }

  const current = articles[idx];
  const previous = idx > 0 ? articles[idx - 1] : null;
  const next = idx < articles.length - 1 ? articles[idx + 1] : null;

  const others = articles.filter((a) => a.id !== current.id);
  const sameCategory = others.filter((a) => a.category === current.category);
  const differentCategory = others.filter((a) => a.category !== current.category);
  const related = [...sameCategory, ...differentCategory].slice(0, 3);

  return { previous, next, related };
}
