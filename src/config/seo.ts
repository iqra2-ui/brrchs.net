import { t } from '../i18n';
import { DISCORD_URL, SITE_DOMAIN as INDEXNOW_HOST_NAME, SITE_URL } from './site';
import { getPageSeoEntry } from './pageSeo';

/** Canonical origin — always from site.ts (never drift from i18n copy). */
export const SITE_ORIGIN = SITE_URL;

export const DEFAULT_OG_IMAGE = '/images/blog/showcase-street-fight-og.webp';

export const GA_MEASUREMENT_ID = import.meta.env.PUBLIC_GA_MEASUREMENT_ID as string | undefined;

/** @example @robrunhacks */
export const TWITTER_SITE = import.meta.env.PUBLIC_TWITTER_SITE as string | undefined;

export const TWITTER_CREATOR = import.meta.env.PUBLIC_TWITTER_CREATOR as string | undefined;

/** Comma-separated profile URLs (X, YouTube, Trustpilot, etc.) for Organization sameAs. */
export function getOrganizationSameAs(): string[] {
  const raw = import.meta.env.PUBLIC_ORG_SAME_AS as string | undefined;
  const fromEnv = raw?.trim()
    ? raw
        .split(',')
        .map((entry) => entry.trim())
        .filter(Boolean)
    : [];
  // Discord is the public community / review intake channel until other profiles are set.
  return [...new Set([DISCORD_URL, ...fromEnv])];
}

export const INDEXNOW_KEY = import.meta.env.INDEXNOW_KEY as string | undefined;

export function canonicalUrl(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return `${SITE_ORIGIN}${path}`;
}

export function absoluteAssetUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized}`;
}

export function resolvePageSeo(pathname: string): { title: string; description: string } {
  const entry = getPageSeoEntry(pathname);
  if (entry) return entry;
  return { title: t.site.title, description: t.site.description };
}

export function pageTitle(keyword: string, brand = t.site.name): string {
  const suffix = ` | ${brand}`;
  const max = 60;
  const full = `${keyword}${suffix}`;
  if (full.length <= max) return full;

  const budget = Math.max(20, max - suffix.length);
  let trimmed = keyword.slice(0, budget).trim();
  const lastSpace = trimmed.lastIndexOf(' ');
  // Never mid-cut a word when appending the brand suffix.
  if (lastSpace > 12) trimmed = trimmed.slice(0, lastSpace).trim();
  return `${trimmed}${suffix}`;
}

export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 630;

export const RSS_FEED_PATH = '/rss.xml';

/** Used by IndexNow postbuild script. */
export const INDEXNOW_HOST = INDEXNOW_HOST_NAME;
