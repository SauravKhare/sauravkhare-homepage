import type { Metadata } from "next";
import { safeMetadataUrl } from "@/lib/url";

export type SeoImage = {
  url: string;
  alt: string;
};

export type SeoData = {
  title: string;
  description: string;
  keywords: string[];
  image: SeoImage | null;
  ogTitle: string;
  ogDescription: string;
  twitterHandle: string | null;
  noIndex: boolean;
  noFollow: boolean;
  canonicalUrl: string | null;
};

export function buildMetadata({
  seo,
  siteName,
  url,
  type = "website",
  appendSiteName = false,
}: {
  seo: SeoData;
  siteName: string;
  url: string;
  type?: "website" | "article";
  appendSiteName?: boolean;
}): Metadata {
  const canonical =
    safeMetadataUrl(seo.canonicalUrl) ?? safeMetadataUrl(url) ?? url;
  const title =
    appendSiteName && seo.title !== siteName
      ? `${seo.title} — ${siteName}`
      : seo.title;

  return {
    title,
    description: seo.description,
    keywords: seo.keywords.length > 0 ? seo.keywords : undefined,
    alternates: { canonical },
    robots: {
      index: !seo.noIndex,
      follow: !seo.noFollow,
      googleBot: {
        index: !seo.noIndex,
        follow: !seo.noFollow,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type,
      locale: "en_US",
      url: canonical,
      siteName,
      title: seo.ogTitle,
      description: seo.ogDescription,
      images: seo.image
        ? [{ url: seo.image.url, width: 1200, height: 630, alt: seo.image.alt }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle,
      description: seo.ogDescription,
      creator: seo.twitterHandle || undefined,
      images: seo.image ? [seo.image.url] : [],
    },
  };
}
