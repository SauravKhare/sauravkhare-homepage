import type { Metadata } from "next";
import Link from "next/link";
import { getBlogIndexData, getChromeData } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

const SITE_URL = "https://sauravkhare.com";

export async function generateMetadata(): Promise<Metadata> {
  const [{ copy }, chrome] = await Promise.all([
    getBlogIndexData(),
    getChromeData(),
  ]);
  return buildMetadata({
    seo: {
      ...chrome.seo,
      title: "Writing",
      description: copy.intro,
      ogTitle: copy.heading,
      ogDescription: copy.intro,
      canonicalUrl: null,
    },
    siteName: chrome.siteName,
    url: `${SITE_URL}/blog`,
    appendSiteName: true,
  });
}

export default async function BlogPage() {
  const { posts, copy } = await getBlogIndexData();

  return (
    <main className="mx-auto max-w-[44rem] px-6 pb-10 pt-20 sm:px-8 sm:pt-28">
      <p className="label text-muted-foreground">{copy.eyebrow}</p>
      <h1 className="display mt-6 text-[clamp(2.25rem,7vw,3.75rem)] text-balance">
        {copy.heading}
      </h1>
      <p className="mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-foreground/80">
        {copy.intro}
      </p>

      <ul className="mt-16 flex flex-col">
        {posts.map((post, index) => {
          const meta = [post.pinned ? "Pinned" : post.kind, post.readTime]
            .filter(Boolean)
            .join(" — ");

          return (
            <li
              key={post.slug}
              className="flex flex-col gap-1.5 border-t border-border/70 py-7 first:border-t-0 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <div>
                {meta ? (
                  <p className="label text-muted-foreground">{meta}</p>
                ) : null}
                <h2
                  className={`display mt-3 text-balance ${
                    index === 0
                      ? "text-[1.625rem] sm:text-[2rem]"
                      : "text-[1.375rem] sm:text-[1.5rem]"
                  }`}
                >
                  <Link href={`/blog/${post.slug}`} className="link">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-[34rem] text-[15px] leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
              </div>
              {post.date ? (
                <time
                  dateTime={post.publishedDate}
                  className="shrink-0 text-[13px] text-muted-foreground tabular-nums sm:text-right"
                >
                  {post.date}
                </time>
              ) : null}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
