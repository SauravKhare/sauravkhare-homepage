import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getChromeData, getNotePageData } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { NoteContent } from "@/components/notes/note-content";

const SITE_URL = "https://sauravkhare.com";

// New notes are rendered on demand and cached. The first visit waits for the
// complete page instead of streaming a partial shell.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [post, chrome] = await Promise.all([
    getNotePageData(slug),
    getChromeData(),
  ]);

  if (!post) return { title: "Note not found — Saurav Khare" };

  return buildMetadata({
    seo: post.seo,
    siteName: chrome.siteName,
    url: `${SITE_URL}/blog/${post.slug}`,
    type: "article",
    appendSiteName: true,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getNotePageData(slug);
  if (!post) notFound();

  const meta = [post.kind, post.readTime].filter(Boolean).join(" — ");

  return (
    <main className="mx-auto max-w-[38rem] px-6 pb-10 pt-16 sm:px-8 sm:pt-24">
      <p className="text-[13px]">
        <Link
          href="/blog"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Writing
        </Link>
      </p>

      <article className="mt-14">
        <header>
          {meta ? <p className="label text-muted-foreground">{meta}</p> : null}
          <h1 className="display mt-5 text-[clamp(2.25rem,7vw,3.5rem)] text-balance">
            {post.title}
          </h1>
          <p className="mt-5 text-[1.125rem] leading-relaxed text-foreground/75">
            {post.excerpt}
          </p>
          {post.date ? (
            <p className="mt-5 text-[13px] text-muted-foreground tabular-nums">
              {post.date}
            </p>
          ) : null}
        </header>

        <div className="mt-12 border-t border-border/70 pt-10">
          <NoteContent content={post.content} />
        </div>
      </article>

      <nav className="mt-16 border-t border-border/70 pt-8 text-[15px]">
        <Link href="/blog" className="link">
          All writing
        </Link>
      </nav>
    </main>
  );
}
