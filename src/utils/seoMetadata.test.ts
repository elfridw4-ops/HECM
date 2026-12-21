import test from 'node:test';
import assert from 'node:assert/strict';
import { FORMATIONS_CATALOG } from '../data/formationsCatalog';
import { SITE_CONTENT } from '../i18n/content';
import {
  buildRouteSeoMetadata,
  buildSocialShareTargets,
  normalizeRelativeUrl,
} from './seoMetadata';

const FR_CONTENT = SITE_CONTENT.fr;

test('normalizeRelativeUrl keeps internal URLs cleanly root-relative without hardcoding domains', () => {
  assert.equal(normalizeRelativeUrl('/assets/share/og-hecm.jpg'), '/assets/share/og-hecm.jpg');
  assert.equal(normalizeRelativeUrl('formations/licence-fca'), '/formations/licence-fca');
  assert.equal(normalizeRelativeUrl(''), '/');
});

test('buildSocialShareTargets produces encoded URLs for WhatsApp, LinkedIn, Facebook, and X', () => {
  const targets = buildSocialShareTargets({
    url: '/formations/licence-fca',
    title: 'FCA — Finance, Comptabilité et Audit',
    summary: 'Licence professionnelle LMD à HECM',
  });

  assert.ok(targets.whatsapp.startsWith('https://wa.me/?text='));
  assert.ok(targets.linkedin.startsWith('https://www.linkedin.com/sharing/share-offsite/?url='));
  assert.ok(targets.facebook.startsWith('https://www.facebook.com/sharer/sharer.php?u='));
  assert.ok(targets.x.startsWith('https://twitter.com/intent/tweet?'));
  assert.ok(targets.x.includes('via=hecmofficiel'));
});

test('buildRouteSeoMetadata emits domain-agnostic relative URLs, OG/Twitter tags, BreadcrumbList, and Schema.org per route', () => {
  const home = buildRouteSeoMetadata({
    route: { view: 'home' },
    content: FR_CONTENT,
    formations: FORMATIONS_CATALOG,
  });
  assert.equal(home.canonicalUrl, '/');
  assert.equal(home.ogType, 'website');
  assert.equal(home.ogImage, '/assets/share/og-hecm.jpg');
  assert.equal(home.breadcrumbJsonLd, null);

  const trackMeta = buildRouteSeoMetadata({
    route: { view: 'formations-detail', slug: 'licence-fca' },
    content: FR_CONTENT,
    formations: FORMATIONS_CATALOG,
  });
  assert.equal(trackMeta.canonicalUrl, '/formations/licence-fca');
  assert.equal(trackMeta.ogImage, '/assets/passeport/etape-01-licence.jpg');
  assert.equal(trackMeta.routeJsonLd?.['@type'], 'Course');
  assert.equal(trackMeta.routeJsonLd?.['courseCode'], 'FCA');
  assert.equal(trackMeta.breadcrumbJsonLd?.['@type'], 'BreadcrumbList');

  const articleMeta = buildRouteSeoMetadata({
    route: { view: 'news-article', slug: 'partenariat-shandong-cohorte' },
    content: FR_CONTENT,
    formations: FORMATIONS_CATALOG,
  });
  assert.equal(articleMeta.ogType, 'article');
  assert.equal(articleMeta.articleMeta?.publishedTime, '2026-08-28');
  assert.equal(articleMeta.routeJsonLd?.['@type'], 'NewsArticle');
  assert.equal(articleMeta.ogImage, '/assets/passeport/etape-03-mobilite.jpg');

  const admissionsMeta = buildRouteSeoMetadata({
    route: { view: 'admissions' },
    content: FR_CONTENT,
    formations: FORMATIONS_CATALOG,
  });
  assert.equal(admissionsMeta.routeJsonLd?.['@type'], 'FAQPage');

  const notFoundTrack = buildRouteSeoMetadata({
    route: { view: 'formations-detail', slug: 'slug-inexistant' },
    content: FR_CONTENT,
    formations: FORMATIONS_CATALOG,
  });
  assert.equal(notFoundTrack.robots, 'noindex, follow');
});
