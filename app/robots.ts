/**
 * app/robots.ts — Robots.txt for Technossus Next.js App Router site.
 *
 * PRODUCTION / STAGING SAFETY:
 *   Production:  VERCEL_ENV === 'production' AND NEXT_PUBLIC_SITE_URL does
 *                not contain 'vercel.app'. Only then crawling is allowed.
 *   Staging / Preview / Local: all crawlers are blocked (Disallow: /).
 *
 * This prevents any preview or branch deployment from being indexed by
 * search engines, while ensuring the live site is fully crawlable.
 *
 * The VERCEL_ENV environment variable is set automatically by Vercel:
 *   'production'  — triggered by the production branch deploy
 *   'preview'     — triggered by PR / branch deploys
 *   'development' — local `vercel dev`
 *
 * NOTE: VERCEL_ENV is only available server-side. It is intentionally NOT
 * prefixed with NEXT_PUBLIC_ to avoid leaking it to the client bundle.
 */

import { MetadataRoute } from 'next';

const PROD_DOMAIN = 'https://www.technossus.com';

const envUrl      = process.env.NEXT_PUBLIC_SITE_URL ?? '';
const vercelEnv   = process.env.VERCEL_ENV ?? '';

// True only when we are on the production Vercel deployment.
const isProduction =
  vercelEnv === 'production' &&
  !envUrl.includes('vercel.app') &&
  !envUrl.includes('localhost');

const sitemapUrl = `${PROD_DOMAIN}/sitemap.xml`;

export default function robots(): MetadataRoute.Robots {
  // ── Staging / preview / local: block all crawlers ─────────────────────────
  if (!isProduction) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
      // No sitemap reference on staging — prevents indexing of staging URLs.
    };
  }

  // ── Production: allow public pages, block private/internal paths ──────────
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/preview/',
          '/test/',
          '/tests/',
          '/private/',
          '/members/',
          '/member/',
          // Block common query-parameter crawl patterns
          '/*?*',
        ],
      },
    ],
    sitemap: sitemapUrl,
  };
}
