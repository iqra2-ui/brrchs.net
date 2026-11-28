import type { SitemapItem } from '@astrojs/sitemap';
import { blogPosts } from '../data/blog';
import { CATALOG_SLUGS } from '../data/products';
import { PRODUCT_BASE } from './site';
import { parseBlogDate } from '../utils/schema';

const blogLastmod = new Map(
  blogPosts.map((post) => [`/blog/${post.slug}/`, parseBlogDate(post.date)] as const),
);

const catalogProductPaths = new Set(
  CATALOG_SLUGS.map((slug) => `${PRODUCT_BASE}${slug}/`),
);

function pathnameFromUrl(url: string): string {
  const path = new URL(url).pathname;
  return path.endsWith('/') ? path : `${path}/`;
}

export function sitemapSerialize(item: SitemapItem): SitemapItem | undefined {
  const path = pathnameFromUrl(item.url);

  if (
    path.includes('/404') ||
    path.startsWith('/go/') ||
    path.startsWith('/forum/') ||
    path.includes('/rss.xml')
  ) {
    return undefined;
  }

  // Keep hub + catalog products; drop legacy Lite / Pro / Unlock All detail URLs.
  if (
    path.startsWith(PRODUCT_BASE) &&
    path !== PRODUCT_BASE &&
    path !== `${PRODUCT_BASE}utilities/` &&
    !catalogProductPaths.has(path)
  ) {
    return undefined;
  }

  const canonical = new URL(item.url);
  canonical.protocol = 'https:';
  canonical.hostname = 'buyrobruncheats.net';
  canonical.search = '';
  canonical.hash = '';
  if (canonical.pathname !== '/' && !canonical.pathname.endsWith('/')) {
    canonical.pathname = `${canonical.pathname}/`;
  }
  item.url = canonical.href;

  // Only stamp lastmod when we have a real content date — never the build day.
  delete item.lastmod;

  if (path === '/') {
    item.priority = 1;
    item.changefreq = 'weekly';
    return item;
  }

  if (path === '/blog/') {
    item.priority = 0.7;
    item.changefreq = 'weekly';
    return item;
  }

  if (path.startsWith('/blog/')) {
    // Secondary intent posts canonicalize to a primary URL — omit from sitemap.
    const post = blogPosts.find((p) => `/blog/${p.slug}/` === path);
    if (post?.supportOf) return undefined;

    item.priority = 0.7;
    item.changefreq = 'monthly';
    const lastmod = blogLastmod.get(path);
    if (lastmod) item.lastmod = lastmod;
    return item;
  }

  if (path.startsWith('/products/')) {
    item.priority = 0.8;
    item.changefreq = 'weekly';
    return item;
  }

  if (
    path === '/about/' ||
    path === '/support/' ||
    path === '/privacy/' ||
    path === '/terms/' ||
    path === '/faq/'
  ) {
    item.priority = 0.5;
    item.changefreq = 'yearly';
    return item;
  }

  item.priority = 0.6;
  item.changefreq = 'monthly';
  return item;
}
