import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import configPromise from "@payload-config";
import { CONTENT_CACHE_TAG } from "@/lib/invalidate-content";
import type { SeoData, SeoImage } from "@/lib/seo";
import { featureFlagsFrom, filterNavLinks } from "@/lib/feature-flags";
import {
  safeEmail,
  safeExternalUrl,
  safeHref,
  safeMetadataUrl,
} from "@/lib/url";

export type NavLink = { label: string; href: string };

export type SocialLink = NavLink & {
  icon: string;
  iconColor: string | null;
};

export type NoteSummary = {
  slug: string;
  title: string;
  excerpt: string;
  kind: string;
  readTime: string | null;
  date: string;
  publishedDate: string;
  pinned: boolean;
  updatedAt: string | null;
};

export type ArchiveScreenshot = SeoImage;

export type ArchiveRecord = {
  index: string;
  label: string;
  year: string;
  description: string;
  href: string;
  screenshot: ArchiveScreenshot | null;
};

export type ArchiveView = {
  eyebrow: string | null;
  heading: string | null;
  description: string | null;
  helperText: string | null;
  footer: string | null;
  records: ArchiveRecord[];
};

export type ChromeData = {
  siteName: string;
  brandHref: string;
  email: string;
  seo: SeoData;
  navLinks: NavLink[];
  socials: SocialLink[];
  footerLinks: NavLink[];
  archive: ArchiveView | null;
  quote: string;
};

export type HomePageData = {
  intro: {
    role: string;
    name: string;
    lead: string;
    secondary: string;
    availability: string;
    location: string;
    timeZone: string;
    timeZoneLabel: string;
  };
  projects: {
    title: string;
    year: string;
    description: string;
    href: string | null;
    technologies: string[];
    screenshot: SeoImage | null;
  }[];
  experience: {
    role: string;
    company: string;
    period: string;
    description: string;
    link: string | null;
  }[];
  posts: NoteSummary[];
  contact: {
    body: string;
    email: string;
  };
  copy: {
    workHeading: string;
    experienceHeading: string;
    writingHeading: string;
    contactHeading: string;
    fullResumeLabel: string;
    allWritingLabel: string;
  };
  sections: {
    hero: boolean;
    work: boolean;
    experience: boolean;
    writing: boolean;
    contact: boolean;
  };
};

export type BlogIndexData = {
  posts: NoteSummary[];
  copy: {
    eyebrow: string;
    heading: string;
    intro: string;
  };
};

export type NotePageData = NoteSummary & {
  content: SerializedEditorState;
  seo: SeoData;
};

export type ResumePageData = {
  eyebrow: string;
  heading: string;
  intro: string;
  skillsHeading: string;
  historyHeading: string;
  pdfLabel: string;
  pdfUrl: string | null;
  skills: {
    group: string;
    items: string[];
  }[];
  history: {
    role: string;
    company: string;
    location: string;
    period: string;
    points: string[];
    tags: string;
    link: string | null;
  }[];
};

const DEFAULT_NAV: NavLink[] = [
  { href: "/#work", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

const DEFAULT_QUOTE = "PER ASPERA AD ASTRA";

const DEFAULT_HOME_COPY = {
  workHeading: "selected work.",
  experienceHeading: "experience.",
  writingHeading: "writing.",
  contactHeading: "contact.",
  fullResumeLabel: "Full résumé",
  allWritingLabel: "All writing",
};

const DEFAULT_WRITING_COPY = {
  eyebrow: "Writing",
  heading: "Notes on interfaces, mostly.",
  intro:
    "Essays, notebooks and fragments from the space between interface design and engineering.",
};

function dateParts(value?: string | null) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return {
    year: date.getUTCFullYear(),
    month: new Intl.DateTimeFormat("en-US", {
      month: "short",
      timeZone: "UTC",
    }).format(date),
  };
}

function formatNoteDate(value?: string | null): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (part: number) => String(part).padStart(2, "0");
  return `${pad(date.getUTCMonth() + 1)}.${pad(date.getUTCDate())}.${date.getUTCFullYear()}`;
}

function formatHomePeriod(
  start?: string | null,
  end?: string | null,
  isCurrent?: boolean | null
): string {
  const from = dateParts(start)?.year;
  if (!from) return "";
  const to = isCurrent ? "now" : dateParts(end)?.year;
  return to ? `${from} — ${to}` : String(from);
}

function formatResumePeriod(
  start?: string | null,
  end?: string | null,
  isCurrent?: boolean | null
): string {
  const from = dateParts(start);
  if (!from) return "";
  const to = isCurrent ? "present" : dateParts(end);
  const fromLabel = `${from.month} ${from.year}`;
  if (!to) return fromLabel;
  const toLabel = to === "present" ? to : `${to.month} ${to.year}`;
  return `${fromLabel} — ${toLabel}`;
}

function collectText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  if ("text" in node && typeof node.text === "string") return node.text;
  if ("children" in node && Array.isArray(node.children)) {
    return node.children.map(collectText).join("");
  }
  return "";
}

function richTextParagraphs(data: unknown): string[] {
  if (!data || typeof data !== "object" || !("root" in data)) return [];
  const root = (data as { root?: { children?: unknown[] } }).root;
  if (!root?.children) return [];
  return root.children.map((node) => collectText(node).trim()).filter(Boolean);
}

function splitParagraphs(value?: string | null): string[] {
  if (!value) return [];
  return value
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function splitKeywords(value?: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);
}

function toNoteSummary(post: {
  slug: string;
  title: string;
  excerpt: string;
  kind: string;
  readTime?: string | null;
  publishedDate: string;
  pinned?: boolean | null;
  updatedAt?: string | null;
}): NoteSummary {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    kind: post.kind,
    readTime: post.readTime ?? null,
    date: formatNoteDate(post.publishedDate),
    publishedDate: post.publishedDate,
    pinned: Boolean(post.pinned),
    updatedAt: post.updatedAt ?? null,
  };
}

function sortNotes<
  T extends { pinned?: boolean | null; publishedDate: string },
>(posts: T[]): T[] {
  return [...posts].sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
    return (
      new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
    );
  });
}

function mediaImage(value: unknown, fallbackAlt = ""): SeoImage | null {
  if (!value || typeof value !== "object" || !("url" in value)) return null;
  const media = value as { url?: string | null; alt?: string | null };
  const url = safeHref(media.url);
  if (!url) return null;
  return {
    url,
    alt: media.alt || fallbackAlt,
  };
}

function documentUrl(document: unknown): string | null {
  if (document && typeof document === "object" && "url" in document) {
    const url = (document as { url?: string | null }).url;
    return safeHref(url);
  }
  return null;
}

function siteSeoFrom(
  seo:
    | {
        title?: string | null;
        description?: string | null;
        keywords?: string | null;
        ogImage?: unknown;
        ogTitle?: string | null;
        ogDescription?: string | null;
        twitterHandle?: string | null;
        noIndex?: boolean | null;
        noFollow?: boolean | null;
        canonicalUrl?: string | null;
      }
    | null
    | undefined,
  siteName: string
): SeoData {
  const title = seo?.title || siteName;
  const description =
    seo?.description ||
    "Saurav Khare is a frontend engineer building fast, stable, well-structured interfaces.";

  return {
    title,
    description,
    keywords: splitKeywords(seo?.keywords),
    image: mediaImage(seo?.ogImage, title),
    ogTitle: seo?.ogTitle || title,
    ogDescription: seo?.ogDescription || description,
    twitterHandle: seo?.twitterHandle?.trim() || null,
    noIndex: Boolean(seo?.noIndex),
    noFollow: Boolean(seo?.noFollow),
    canonicalUrl: safeMetadataUrl(seo?.canonicalUrl),
  };
}

export async function getChromeData(): Promise<ChromeData> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAG);

  const payload = await getPayload({ config: configPromise });
  const [site, archives, featureFlags] = await Promise.all([
    payload.findGlobal({ slug: "site", depth: 1 }),
    payload.findGlobal({ slug: "archives", depth: 1 }),
    payload.findGlobal({ slug: "feature-flags", depth: 0 }),
  ]);

  const features = featureFlagsFrom(featureFlags);
  const siteName = site.brandName || "Saurav Khare";
  const rawNavLinks =
    site.headerNavLinks && site.headerNavLinks.length > 0
      ? site.headerNavLinks
          .map((link) => ({
            label: link.label,
            href: safeHref(link.href),
          }))
          .filter((link): link is NavLink => Boolean(link.label && link.href))
      : DEFAULT_NAV;
  const navLinks = filterNavLinks(rawNavLinks, features);

  const socials: SocialLink[] = (site.socialPlatforms ?? [])
    .map((platform) => {
      const href = safeExternalUrl(platform.url);
      if (!href) return null;
      return {
        label: platform.name,
        href,
        icon: platform.icon || "XLogo",
        iconColor: platform.iconColor || null,
      };
    })
    .filter((platform): platform is SocialLink => Boolean(platform));

  const customFooterLinks =
    site.footerNavLinks && site.footerNavLinks.length > 0
      ? site.footerNavLinks
          .map((link) => ({
            label: link.label,
            href: safeHref(link.href),
          }))
          .filter((link): link is NavLink => Boolean(link.label && link.href))
      : [];
  const footerLinks =
    customFooterLinks.length > 0
      ? filterNavLinks(customFooterLinks, features)
      : [
          ...socials.map(({ label, href }) => ({ label, href })),
          { label: "Résumé", href: "/resume" },
        ];

  const records = (archives.records ?? [])
    .map((record) => {
      const href = safeExternalUrl(record.url);
      if (!href) return null;
      return {
        index: record.index,
        label: record.label,
        year: record.year,
        description: record.description,
        href,
        screenshot: mediaImage(record.screenshot, `${record.label} screenshot`),
      };
    })
    .filter((record): record is ArchiveRecord => Boolean(record));

  const archiveVisible = features.archive && records.length > 0;
  const email = safeEmail(site.email) || "hello@sauravkhare.com";

  return {
    siteName,
    brandHref: safeHref(site.brandLink) || "/",
    email,
    seo: siteSeoFrom(site.seo, siteName),
    navLinks,
    socials,
    footerLinks,
    archive: archiveVisible
      ? {
          eyebrow: archives.eyebrow ?? null,
          heading: archives.heading ?? null,
          description: archives.description ?? null,
          helperText:
            archives.helperText === null || archives.helperText === undefined
              ? "pick a year — they're frozen in there →"
              : archives.helperText || null,
          footer: archives.footer ?? null,
          records,
        }
      : null,
    quote: site.footerQuote || DEFAULT_QUOTE,
  };
}

export async function getHomePageData(): Promise<HomePageData> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAG);

  const payload = await getPayload({ config: configPromise });
  const [site, homePage, projects, experiences, posts, featureFlags] =
    await Promise.all([
      payload.findGlobal({ slug: "site", depth: 0 }),
      payload.findGlobal({ slug: "home-page", depth: 0 }),
      payload.find({
        collection: "projects",
        depth: 1,
        pagination: false,
        sort: "order",
      }),
      payload.find({
        collection: "experiences",
        depth: 1,
        pagination: false,
        sort: "-startingDate",
      }),
      payload.find({
        collection: "posts",
        depth: 0,
        pagination: false,
        sort: "-publishedDate",
        where: { _status: { equals: "published" } },
      }),
      payload.findGlobal({ slug: "feature-flags", depth: 0 }),
    ]);

  const features = featureFlagsFrom(featureFlags);
  const bioParagraphs = richTextParagraphs(homePage.bio);
  const secondaryParagraphs = [
    ...splitParagraphs(homePage.introSecondary),
    ...bioParagraphs.slice(1),
  ];
  const sortedPosts = sortNotes(posts.docs);
  const email = safeEmail(site.email) || "hello@sauravkhare.com";

  return {
    intro: {
      role: homePage.eyebrow || "Frontend engineer",
      name: site.brandName || "Saurav Khare",
      lead: bioParagraphs[0] || "",
      secondary: secondaryParagraphs.join("\n\n"),
      availability: homePage.availability || "Available for new work",
      location: homePage.location || "Bengaluru, India",
      timeZone: homePage.timeZone || "Asia/Kolkata",
      timeZoneLabel: homePage.timeZoneLabel || "IST",
    },
    projects: projects.docs.map((project) => ({
      title: project.projectName,
      year: project.year || "",
      description: project.description,
      href: safeExternalUrl(project.projectLink),
      technologies: (project.technologies ?? [])
        .map((technology) =>
          typeof technology === "object" ? technology.technology : ""
        )
        .filter(Boolean),
      screenshot: mediaImage(project.screenshot, project.projectName),
    })),
    experience: experiences.docs.map((item) => ({
      role: item.position,
      company: item.companyName,
      period: formatHomePeriod(
        item.startingDate,
        item.endingDate,
        item.isCurrent
      ),
      description: item.description || "",
      link: safeExternalUrl(item.link),
    })),
    posts: sortedPosts.slice(0, 3).map(toNoteSummary),
    contact: {
      body: homePage.contactBody || "",
      email,
    },
    copy: {
      workHeading: homePage.workHeading || DEFAULT_HOME_COPY.workHeading,
      experienceHeading:
        homePage.experienceHeading || DEFAULT_HOME_COPY.experienceHeading,
      writingHeading:
        homePage.writingHeading || DEFAULT_HOME_COPY.writingHeading,
      contactHeading:
        homePage.contactHeading || DEFAULT_HOME_COPY.contactHeading,
      fullResumeLabel:
        homePage.fullResumeLabel || DEFAULT_HOME_COPY.fullResumeLabel,
      allWritingLabel:
        homePage.allWritingLabel || DEFAULT_HOME_COPY.allWritingLabel,
    },
    sections: {
      hero: features.hero,
      work: features.work,
      experience: features.experience,
      writing: features.writing,
      contact: features.contact,
    },
  };
}

export async function getBlogIndexData(): Promise<BlogIndexData> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAG);

  const payload = await getPayload({ config: configPromise });
  const [posts, writingPage] = await Promise.all([
    payload.find({
      collection: "posts",
      depth: 0,
      pagination: false,
      sort: "-publishedDate",
      where: { _status: { equals: "published" } },
    }),
    payload.findGlobal({ slug: "writing-page", depth: 0 }),
  ]);

  return {
    posts: sortNotes(posts.docs).map(toNoteSummary),
    copy: {
      eyebrow: writingPage.eyebrow || DEFAULT_WRITING_COPY.eyebrow,
      heading: writingPage.heading || DEFAULT_WRITING_COPY.heading,
      intro: writingPage.intro || DEFAULT_WRITING_COPY.intro,
    },
  };
}

export async function getNotePageData(
  slug: string
): Promise<NotePageData | null> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAG);

  const payload = await getPayload({ config: configPromise });
  const [result, writingPage] = await Promise.all([
    payload.find({
      collection: "posts",
      depth: 2,
      limit: 1,
      where: {
        and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }],
      },
    }),
    payload.findGlobal({ slug: "writing-page", depth: 1 }),
  ]);

  const post = result.docs[0];
  if (!post) return null;

  const title =
    post.seo?.title && post.seo.title !== "Saurav Khare"
      ? post.seo.title
      : post.title;
  const description = post.seo?.description || post.excerpt;
  const image =
    mediaImage(post.seo?.ogImage, post.title) ||
    mediaImage(post.coverImage, post.coverImageAlt || post.title) ||
    mediaImage(writingPage.ogImage, post.title) ||
    mediaImage(writingPage.fallbackCover, post.title);

  return {
    ...toNoteSummary(post),
    content: post.content as SerializedEditorState,
    seo: {
      title,
      description,
      keywords: splitKeywords(post.seo?.keywords),
      image,
      ogTitle: post.seo?.ogTitle || title,
      ogDescription: post.seo?.ogDescription || description,
      twitterHandle: post.seo?.twitterHandle?.trim() || null,
      noIndex: Boolean(post.seo?.noIndex),
      noFollow: Boolean(post.seo?.noFollow),
      canonicalUrl: safeMetadataUrl(post.seo?.canonicalUrl),
    },
  };
}

export async function getResumePageData(): Promise<ResumePageData> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAG);

  const payload = await getPayload({ config: configPromise });
  const [resume, experiences, technologies, site] = await Promise.all([
    payload.findGlobal({ slug: "resume", depth: 0 }),
    payload.find({
      collection: "experiences",
      depth: 2,
      pagination: false,
      sort: "-startingDate",
    }),
    payload.find({
      collection: "technologies",
      depth: 0,
      pagination: false,
      sort: "technology",
    }),
    payload.findGlobal({ slug: "site", depth: 2 }),
  ]);

  const groups = new Map<string, string[]>();
  const order = [
    "Languages",
    "Frameworks",
    "Styling",
    "Design",
    "Tooling",
    "Data",
    "Tools",
  ];
  for (const technology of technologies.docs) {
    const group = technology.group || "Tools";
    const items = groups.get(group) ?? [];
    items.push(technology.technology);
    groups.set(group, items);
  }

  const skills = [...groups.entries()]
    .sort(([a], [b]) => {
      const aIndex = order.indexOf(a);
      const bIndex = order.indexOf(b);
      return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
    })
    .map(([group, items]) => ({ group, items }));

  return {
    eyebrow: resume.eyebrow || "Résumé — CV",
    heading: resume.heading || "Six years of building for the web",
    intro: resume.intro || "",
    skillsHeading: resume.skillsHeading || "Skills",
    historyHeading: resume.historyHeading || "Work history",
    pdfLabel: resume.pdfLabel || "Download PDF",
    pdfUrl: documentUrl(site.resume),
    skills,
    history: experiences.docs.map((item) => {
      const techs = (item.technologies ?? [])
        .map((technology) =>
          typeof technology === "object" ? technology.technology : ""
        )
        .filter(Boolean);
      const highlights = (item.highlights ?? [])
        .map((highlight) => highlight.text)
        .filter(Boolean);
      return {
        role: item.position,
        company: item.companyName,
        location: item.location || "",
        period: formatResumePeriod(
          item.startingDate,
          item.endingDate,
          item.isCurrent
        ),
        points:
          highlights.length > 0
            ? highlights
            : item.description
              ? [item.description]
              : [],
        tags: techs.join(" · "),
        link: safeExternalUrl(item.link),
      };
    }),
  };
}
