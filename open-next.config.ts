import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  // Serves prerendered pages straight from the Workers static assets.
  // Read-only: it does not support revalidation (ISR / revalidateTag).
  // When you need revalidation or `use cache` entries written at runtime,
  // switch to the R2 cache: see https://opennext.js.org/cloudflare/caching
  incrementalCache: staticAssetsIncrementalCache,
});
