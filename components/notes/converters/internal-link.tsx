import type { SerializedLinkNode } from "@payloadcms/richtext-lexical";
import { safeHref } from "@/lib/url";

const collectionRoutes: Record<string, (slug: string) => string> = {
  posts: (slug) => `/blog/${slug}`,
};

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const doc = linkNode.fields.doc;
  if (!doc) return "/";

  const { value, relationTo } = doc;
  const slug =
    value && typeof value === "object" && "slug" in value
      ? String(value.slug)
      : undefined;
  if (!slug) return "/";

  const route = collectionRoutes[relationTo];
  return route ? route(slug) : `/${slug}`;
};

export function linkToHref(linkNode: SerializedLinkNode): string | null {
  if (linkNode.fields.linkType === "internal") {
    return internalDocToHref({ linkNode });
  }
  return safeHref(linkNode.fields.url);
}

export { internalDocToHref };
