import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Aucune page ne se régénère toute seule (ni `revalidate` ni `revalidatePath`) : les pages
// statiques sont celles du build, servies sans réveiller Next. Ni R2 ni Durable Object à payer.
// Si une page prend un jour un `revalidate`, il faudra passer au cache R2 et à sa file.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
