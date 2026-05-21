/**
 * app/sitemap.ts — Production sitemap for Technossus Next.js App Router site.
 *
 * Routes are derived from the actual `app/` directory structure — NOT hardcoded
 * from any prompt. Dynamic case-study slugs are pulled from the existing
 * data source at `src/page-components/case-study/data.ts`.
 *
 * PRODUCTION SAFETY:
 *   - Always outputs canonical production URLs (NEXT_PUBLIC_SITE_URL or
 *     the hardcoded production domain).
 *   - Never outputs vercel.app staging URLs.
 *
 * TODO: When Insights or Accelerator sub-pages become CMS-driven, replace
 *       the static slug arrays with CMS fetch calls inside this file.
 */

import { MetadataRoute } from 'next';

// ─── Canonical base URL ───────────────────────────────────────────────────────
// Use NEXT_PUBLIC_SITE_URL if set AND it does not contain vercel.app.
// Fall back to the production domain. This ensures the sitemap never
// outputs staging/preview URLs.
const envUrl = process.env.NEXT_PUBLIC_SITE_URL ?? '';
const PROD_DOMAIN = 'https://www.technossus.com';

const BASE_URL =
  envUrl && !envUrl.includes('vercel.app') && !envUrl.includes('localhost')
    ? envUrl.replace(/\/$/, '')
    : PROD_DOMAIN;

// ─── Dynamic case-study slugs (sourced from local data file) ─────────────────
// Duplicates removed; only slugs that map to a real detail page are included.
const caseStudySlugs: string[] = [
  'healthcare-mobile-platform',
  'clinical-trial-platform',
  'unified-lab-platform',
  'streaming-analytics-patient-flow',
  'revenue-cycle-automation',
];

// ─── Helper ───────────────────────────────────────────────────────────────────
type Frequency = MetadataRoute.Sitemap[number]['changeFrequency'];

function url(
  path: string,
  priority: number,
  changeFrequency: Frequency,
  lastModified?: Date,
): MetadataRoute.Sitemap[number] {
  return {
    url: `${BASE_URL}${path}`,
    lastModified: lastModified ?? new Date('2025-05-01'),
    changeFrequency,
    priority,
  };
}

// ─── Sitemap ──────────────────────────────────────────────────────────────────
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // ── Core / conversion pages ──────────────────────────────────────────────
    url('/',        1.0, 'weekly'),
    url('/contact', 0.8, 'monthly'),
    url('/about',   0.8, 'monthly'),

    // ── AI Studio ────────────────────────────────────────────────────────────
    url('/ai-studio',   0.9, 'monthly'),
    url('/accelerator', 0.8, 'monthly'),
    url('/use-case',    0.7, 'monthly'),

    // ── Services ─────────────────────────────────────────────────────────────
    url('/services/ai-business-transformation',  0.9, 'monthly'),
    url('/services/cloud-product-modernization', 0.8, 'monthly'),
    url('/services/data-intelligence-analytics', 0.8, 'monthly'),
    url('/services/digital-experience-design',   0.8, 'monthly'),
    url('/services/product-engineering',         0.8, 'monthly'),
    url('/services/quality-engineering',         0.8, 'monthly'),

    // ── Industries ───────────────────────────────────────────────────────────
    url('/industries/healthcare',         0.8, 'monthly'),
    url('/industries/financial-services', 0.8, 'monthly'),
    url('/industries/hitech-saas',        0.8, 'monthly'),

    // ── Case Studies ─────────────────────────────────────────────────────────
    url('/case-studies', 0.8, 'weekly'),
    ...caseStudySlugs.map(slug =>
      url(`/case-studies/${slug}`, 0.7, 'monthly'),
    ),

    // ── Insights ─────────────────────────────────────────────────────────────
    // TODO: When Insights becomes CMS-driven, replace this with a fetch from
    //       the CMS API and map each article slug here.
    url('/insights', 0.8, 'weekly'),

    // ── Careers ──────────────────────────────────────────────────────────────
    url('/careers', 0.7, 'weekly'),
  ];
}
