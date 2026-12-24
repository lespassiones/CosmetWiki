// Canonical site URL used by metadata, sitemap, robots and JSON-LD.
//
// Resolution order (first match wins):
//   1. NEXT_PUBLIC_SITE_URL - explicit override, set this to your custom
//      domain (e.g. "https://cosme-check.com") once you have one.
//   2. Localhost fallback for `next dev`.
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl().replace(/\/$/, "");
