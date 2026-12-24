import { describe, expect, it } from "vitest";
import { buildMetadata, type SeoData } from "./seo";

const seo: SeoData = {
  title: "Note title",
  description: "Summary",
  keywords: ["interfaces", "react"],
  image: { url: "https://res.cloudinary.com/demo/image.png", alt: "Cover" },
  ogTitle: "Social title",
  ogDescription: "Social summary",
  twitterHandle: "@example",
  noIndex: true,
  noFollow: false,
  canonicalUrl: null,
};

describe("buildMetadata", () => {
  it("builds page metadata with canonical, robots and social cards", () => {
    const metadata = buildMetadata({
      seo,
      siteName: "Saurav Khare",
      url: "https://sauravkhare.com/blog/note",
      type: "article",
      appendSiteName: true,
    });

    expect(metadata.title).toBe("Note title — Saurav Khare");
    expect(metadata.alternates).toEqual({
      canonical: "https://sauravkhare.com/blog/note",
    });
    expect(metadata.robots).toMatchObject({ index: false, follow: true });
    expect(metadata.openGraph).toMatchObject({
      title: "Social title",
      description: "Social summary",
      url: "https://sauravkhare.com/blog/note",
    });
    expect(metadata.twitter).toMatchObject({
      creator: "@example",
    });
  });

  it("uses the configured canonical URL when present", () => {
    const metadata = buildMetadata({
      seo: { ...seo, canonicalUrl: "https://sauravkhare.com/custom" },
      siteName: "Saurav Khare",
      url: "https://sauravkhare.com/blog/note",
    });
    expect(metadata.alternates).toEqual({
      canonical: "https://sauravkhare.com/custom",
    });
  });
});
