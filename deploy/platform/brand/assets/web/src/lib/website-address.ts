/*
 * A brand's website is a website address and nothing else: the free AI report
 * reads the site, and AI answers are matched to it by its address. A social
 * media handle, an e-mail address or a page on someone else's site is refused.
 */

/** Sites where a page belongs to an account: the address alone is the site's own, a page on it is a profile. */
const PROFILE_SITES = new Set([
  'facebook.com',
  'fb.com',
  'instagram.com',
  'linkedin.com',
  'linktr.ee',
  'pinterest.com',
  'reddit.com',
  'snapchat.com',
  't.me',
  'telegram.me',
  'threads.net',
  'tiktok.com',
  'twitter.com',
  'wa.me',
  'whatsapp.com',
  'x.com',
  'youtube.com',
]);

const LABEL = '[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?';
const ADDRESS = new RegExp(`^(?:${LABEL}\\.)+(?:xn--[a-z0-9-]{2,59}|[a-z]{2,63})$`);

/**
 * The bare address of what someone typed as their website
 * ("https://www.acme.com/shop" gives "acme.com"), or null when it is not one.
 */
export function websiteAddress(typed: string | null | undefined): string | null {
  const text = (typed ?? '').trim().toLowerCase();
  if (!text || /[\s@]/.test(text)) return null;
  let url: URL;
  try {
    // The browser's own reading: an address in another script becomes its xn-- form.
    url = new URL(/^https?:\/\//.test(text) ? text : `https://${text}`);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, '').replace(/\.$/, '');
  if (!ADDRESS.test(host)) return null;
  const site = host.split('.').slice(-2).join('.');
  if (PROFILE_SITES.has(site) && url.pathname.length > 1) return null;
  return host;
}
