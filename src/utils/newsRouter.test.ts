import test from 'node:test';
import assert from 'node:assert/strict';
import type { NewsArticleData } from '../i18n/content';
import {
  ALL_NEWS_CATEGORY,
  buildNewsUrl,
  filterNewsArticles,
  getAdjacentArticles,
  getNewsCategories,
  parseAppRoute,
} from './newsRouter';

const SAMPLE_ARTICLES: NewsArticleData[] = [
  {
    id: 'soiree-hecm-24',
    title: '24e soirée HECM',
    date: 'Mai 2024',
    isoDate: '2024-05',
    category: 'Vie étudiante',
    location: 'Cotonou',
    readTimeMinutes: 3,
    author: 'Rédaction HECM',
    excerpt: 'Extrait 1',
    fullText: ['Paragraphe 1'],
    highlights: ['Point 1'],
    imageSrc: '/a1.jpg',
    altText: 'Alt 1',
    imageCaption: 'Légende 1',
    sourceLabel: 'hecm-afrique.net',
  },
  {
    id: 'recrutement-docteurs',
    title: 'Recrutement de docteurs',
    date: 'Mai 2024',
    isoDate: '2024-05',
    category: 'Corps professoral',
    location: 'Kandi & Akpakpa',
    readTimeMinutes: 3,
    author: 'Rédaction HECM',
    excerpt: 'Extrait 2',
    fullText: ['Paragraphe 2'],
    highlights: ['Point 2'],
    imageSrc: '/a2.jpg',
    altText: 'Alt 2',
    imageCaption: 'Légende 2',
    sourceLabel: 'hecm-afrique.net',
  },
  {
    id: 'partenariat-shandong',
    title: 'Départ cohorte Shandong',
    date: 'Août 2026',
    isoDate: '2026-08',
    category: 'International',
    location: 'Jéricho, Cotonou',
    readTimeMinutes: 4,
    author: 'Rédaction HECM',
    excerpt: 'Extrait 3',
    fullText: ['Paragraphe 3'],
    highlights: ['Point 3'],
    imageSrc: '/a3.jpg',
    altText: 'Alt 3',
    imageCaption: 'Légende 3',
    sourceLabel: 'Service Mobilité HECM',
  },
  {
    id: 'autre-vie-etudiante',
    title: 'Vie étudiante bis',
    date: 'Oct. 2025',
    isoDate: '2025-10',
    category: 'Vie étudiante',
    location: 'Abomey-Calavi',
    readTimeMinutes: 2,
    author: 'Rédaction HECM',
    excerpt: 'Extrait 4',
    fullText: ['Paragraphe 4'],
    highlights: ['Point 4'],
    imageSrc: '/a4.jpg',
    altText: 'Alt 4',
    imageCaption: 'Légende 4',
    sourceLabel: 'hecm-afrique.net',
  },
];

test('parseAppRoute resolves home, archive with category query, and article slugs', () => {
  assert.deepEqual(parseAppRoute('/'), { view: 'home' });
  assert.deepEqual(parseAppRoute('/index.html'), { view: 'home' });
  assert.deepEqual(parseAppRoute('/actualites'), {
    view: 'news-index',
    category: ALL_NEWS_CATEGORY,
  });
  assert.deepEqual(parseAppRoute('/actualites/'), {
    view: 'news-index',
    category: ALL_NEWS_CATEGORY,
  });
  assert.deepEqual(parseAppRoute('/actualites', '?categorie=Vie%20%C3%A9tudiante'), {
    view: 'news-index',
    category: 'Vie étudiante',
  });
  assert.deepEqual(parseAppRoute('/actualites/soiree-hecm-24/'), {
    view: 'news-article',
    slug: 'soiree-hecm-24',
  });
  assert.deepEqual(parseAppRoute('/admissions'), { view: 'admissions' });
  assert.deepEqual(parseAppRoute('/admissions/'), { view: 'admissions' });
  assert.deepEqual(parseAppRoute('/campus'), { view: 'campus' });
  assert.deepEqual(parseAppRoute('/international/'), { view: 'international' });
});

test('buildNewsUrl builds clean root-relative paths', () => {
  assert.equal(buildNewsUrl(), '/actualites');
  assert.equal(buildNewsUrl(undefined, ALL_NEWS_CATEGORY), '/actualites');
  assert.equal(buildNewsUrl(undefined, 'International'), '/actualites?categorie=International');
  assert.equal(buildNewsUrl('soiree-hecm-24'), '/actualites/soiree-hecm-24');
});

test('category extraction and filtering work accurately', () => {
  assert.deepEqual(getNewsCategories(SAMPLE_ARTICLES), [
    'Toutes',
    'Vie étudiante',
    'Corps professoral',
    'International',
  ]);
  assert.equal(filterNewsArticles(SAMPLE_ARTICLES, ALL_NEWS_CATEGORY).length, 4);
  assert.equal(filterNewsArticles(SAMPLE_ARTICLES, 'Vie étudiante').length, 2);
  assert.equal(filterNewsArticles(SAMPLE_ARTICLES, 'Inexistant').length, 0);
});

test('getAdjacentArticles returns accurate previous, next, and category-prioritized related dispatches', () => {
  const first = getAdjacentArticles(SAMPLE_ARTICLES, 'soiree-hecm-24');
  assert.equal(first.previous, null);
  assert.equal(first.next?.id, 'recrutement-docteurs');
  assert.equal(first.related[0].id, 'autre-vie-etudiante');
  assert.equal(first.related.length, 3);

  const middle = getAdjacentArticles(SAMPLE_ARTICLES, 'recrutement-docteurs');
  assert.equal(middle.previous?.id, 'soiree-hecm-24');
  assert.equal(middle.next?.id, 'partenariat-shandong');

  const last = getAdjacentArticles(SAMPLE_ARTICLES, 'autre-vie-etudiante');
  assert.equal(last.next, null);
  assert.equal(last.previous?.id, 'partenariat-shandong');

  const unknown = getAdjacentArticles(SAMPLE_ARTICLES, 'slug-inconnu');
  assert.equal(unknown.previous, null);
  assert.equal(unknown.next, null);
  assert.equal(unknown.related.length, 3);
});
