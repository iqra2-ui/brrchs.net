/**
 * Unique titles/descriptions per route — high-intent Rob Run cheats SERPs.
 * Titles ~50–60 chars; descriptions ~140–155 chars.
 * Primary keyword: Rob Run cheats / buyrobruncheats.net
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Rob Run Cheats | ESP Soft Aim Roulette & Spoofer',
    description:
      'Buy Rob Run cheats for Steam PC: ESP, soft aim, banks & roulette markers, betting helpers and HWID spoofer—stream-proof overlays for Open World and Heists.',
  },
  '/products/robrun-cheat/': {
    title: 'Buy Rob Run Cheats | Elite Spoofer Skins & Cloud',
    description:
      'Shop Rob Run cheats with banks & roulette, Elite ESP, HWID Spoofer, UGC, Skin Changer and Cloud DMA—module lists, guides and secure partner checkout.',
  },
  '/products/robrun-cheat/elite/': {
    title: 'Buy ROB RUN Elite Cheats | ESP Soft Aim Roulette',
    description:
      'Buy Rob Run Elite cheats: player ESP, soft aim, banks & roulette markers, roulette HUD helpers, loot farm tools and priority patch updates for Steam PC.',
  },
  '/products/robrun-cheat/hwid-spoofer/': {
    title: 'Buy ROB RUN HWID Spoofer | Reset Hardware Ban IDs',
    description:
      'Buy a ROB RUN HWID spoofer to rotate disk, MAC and GPU IDs after Easy Anti-Cheat flags your hardware. Portal setup guide and Discord help included.',
  },
  '/products/robrun-cheat/ugc/': {
    title: 'Buy ROB RUN UGC Unban Tools | Steam Account Recovery',
    description:
      'Buy ROB RUN UGC unban tools for Steam holds, bans and restrictions—document cases, track status and rebuild access with structured appeal workflows.',
  },
  '/products/robrun-cheat/skin-changer/': {
    title: 'Buy ROB RUN Skin Changer | Unlock PC Cosmetics Fast',
    description:
      'Buy ROB RUN Skin Changer for Steam PC—unlock weapon and character cosmetics locally with catalog search, favorites list and loadout preview tools.',
  },
  '/products/robrun-cheat/cloud-dma/': {
    title: 'Buy Cloud DMA for ROB RUN | Loader Without DMA Card',
    description:
      'Buy Cloud DMA for ROB RUN cheats—cloud memory access without a local DMA card. Portal key delivery, setup walkthrough and lifetime access options.',
  },
  '/products/robrun-cheat/utilities/': {
    title: 'Buy Rob Run Utilities | Spoofer Skin Changer Cloud',
    description:
      'Compare HWID Spoofer, UGC recovery, Skin Changer and Cloud DMA for ROB RUN—feature lists, use cases and product pages before you open checkout.',
  },
  '/blog/': {
    title: 'Rob Run Cheats Guides | ESP Soft Aim Roulette Tips',
    description:
      'Read Rob Run cheats buy guides—ESP, soft aim, banks & roulette, FOV, HWID recovery after bans, and loader setup notes for Windows Steam PC players.',
  },
  '/forum/': {
    title: 'Rob Run Cheats Forum | Checkout Loader & Patch Q&A',
    description:
      'Buyer community for Rob Run cheats: checkout delivery, Windows loader setup, patch-day status, HWID swaps and support tickets—unique Q&A, not blog reprints.',
  },
  '/reviews/': {
    title: 'Rob Run Cheats Reviews | Verified Buyer Ratings 2026',
    description:
      'Buyer reviews for ROB RUN Elite, HWID Spoofer, UGC, Skin Changer and Cloud DMA. Ratings and setup notes after checkout on buyrobruncheats.net.',
  },
  '/faq/': {
    title: 'Rob Run Cheats FAQ | Setup Ban Risk Before You Buy',
    description:
      'Rob Run cheats FAQ before you buy: Windows and Steam setup, Elite modules, banks & roulette, ban risk, checkout delivery and HWID reset steps today.',
  },
  '/terms/': {
    title: 'Rob Run Cheats Terms of Sale | License Refund Rules',
    description:
      'Legal terms for purchasing Rob Run cheats licenses on buyrobruncheats.net—delivery, personal-use limits, refunds, ban risk and acceptable product use.',
  },
  '/about/': {
    title: 'About Rob Run Cheats | Store Guides and Support Hub',
    description:
      'About Rob Run Cheats: buy Rob Run cheats for Open World and Heists—tiers, utilities, patch-day loader updates and honest status notes after checkout.',
  },
  '/support/': {
    title: 'Rob Run Cheats Support | Delivery Uptime & FAQ Help',
    description:
      'Rob Run cheats support hub: worldwide digital delivery, reliable uptime, fast responses, FAQ and buy guides for loader, HWID and checkout questions.',
  },
  '/privacy/': {
    title: 'Rob Run Cheats Privacy Policy | Cookies Data Rights',
    description:
      'Privacy policy for buyrobruncheats.net—cookies, analytics, support ticket data, checkout partners, retention rules and your rights when browsing or buying.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}
