import { revalidateTag } from "next/cache";

/**
 * Every frontend page is rendered from cached content tagged with this value.
 * Content edits expire the whole tag. The next refresh rebuilds a complete page,
 * which avoids maintaining a dependency map between CMS records and routes.
 */
export const CONTENT_CACHE_TAG = "frontend-content";

export function invalidateContent(): void {
  revalidateTag(CONTENT_CACHE_TAG, { expire: 0 });
}
