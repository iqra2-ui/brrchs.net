/** Checkout destinations keyed by internal product id (Zadeyo affiliate go links). */
export const CHECKOUT_URLS = {
  /** Main ROB RUN cheat suite — all Get access cheat CTAs */
  robrun: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Frobrun',
  /** HWID Spoofer */
  hwidSpoofer: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Fhwid-spoofer',
  /** Cloud DMA infrastructure */
  cloudDma: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Fcloud-dma',
  /** AWS / cloud slot (paired with Cloud DMA) */
  cloud: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Faws',
  /** UGC / account recovery */
  ugc: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Fugc',
  /** Skin changer / Unlock All */
  skinChanger: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Fskin-changer',
};

/** Checkout paths → external product URLs (Node serve, CF _redirects, Astro middleware). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/robrun', CHECKOUT_URLS.robrun],
  ['/go/robrun/', CHECKOUT_URLS.robrun],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwidSpoofer],
  ['/go/cloud-dma', CHECKOUT_URLS.cloudDma],
  ['/go/cloud-dma/', CHECKOUT_URLS.cloudDma],
  ['/go/cloud', CHECKOUT_URLS.cloud],
  ['/go/cloud/', CHECKOUT_URLS.cloud],
  ['/go/aws', CHECKOUT_URLS.cloud],
  ['/go/aws/', CHECKOUT_URLS.cloud],
  ['/go/ugc', CHECKOUT_URLS.ugc],
  ['/go/ugc/', CHECKOUT_URLS.ugc],
  ['/go/skin-changer', CHECKOUT_URLS.skinChanger],
  ['/go/skin-changer/', CHECKOUT_URLS.skinChanger],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}