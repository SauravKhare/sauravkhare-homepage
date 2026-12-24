import type { Metadata } from "next";
import Link from "next/link";
import { getChromeData, getResumePageData } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

const SITE_URL = "https://sauravkhare.com";

export async function generateMetadata(): Promise<Metadata> {
  const chrome = await getChromeData();
  return buildMetadata({
    seo: {
      ...chrome.seo,
      title: "Résumé",
      description:
        "Work history, skills, and experience for Saurav Khare, frontend engineer.",
      ogTitle: "Résumé — Saurav Khare",
      ogDescription:
        "Work history, skills, and experience for Saurav Khare, frontend engineer.",
      canonicalUrl: null,
    },
    siteName: chrome.siteName,
    url: `${SITE_URL}/resume`,
    appendSiteName: true,
  });
}

export default async function ResumePage() {
  const resume = await getResumePageData();

  return (
    <main className="mx-auto max-w-[44rem] px-6 pt-16 sm:px-8 sm:pt-24">
      <p className="label text-muted-foreground">{resume.eyebrow}</p>
      <h1 className="display mt-6 text-[clamp(2.25rem,6.5vw,3.5rem)] text-balance">
        {resume.heading}
      </h1>
      {resume.intro ? (
        <p className="mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-foreground/80">
          {resume.intro}
        </p>
      ) : null}
      {resume.pdfUrl ? (
        <p className="mt-6 text-[15px]">
          <a
            href={resume.pdfUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="link"
          >
            {resume.pdfLabel}
            <span aria-hidden="true"> ↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      ) : null}

      {resume.skills.length > 0 ? (
        <section aria-labelledby="skills-heading" className="mt-16">
          <h2 id="skills-heading" className="label text-muted-foreground">
            {resume.skillsHeading}
          </h2>
          <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {resume.skills.map((group) => (
              <div key={group.group}>
                <dt className="text-[13px] font-medium">{group.group}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                  {group.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {resume.history.length > 0 ? (
        <section aria-labelledby="history-heading" className="mt-16">
          <h2 id="history-heading" className="label text-muted-foreground">
            {resume.historyHeading}
          </h2>
          <ol className="mt-6 flex flex-col">
            {resume.history.map((item) => (
              <li
                key={`${item.company}-${item.period}-${item.role}`}
                className="border-t border-border/70 py-6 first:border-t-0 first:pt-0 last:pb-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-[1.0625rem] font-medium">
                    {item.role}{" "}
                    <span className="text-muted-foreground">
                      —{" "}
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="transition-colors hover:text-foreground"
                        >
                          {item.company}
                        </a>
                      ) : (
                        item.company
                      )}
                    </span>
                  </h3>
                  {item.period ? (
                    <span className="shrink-0 text-[13px] text-muted-foreground tabular-nums">
                      {item.period}
                    </span>
                  ) : null}
                </div>
                {item.location ? (
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    {item.location}
                  </p>
                ) : null}
                {item.points.length > 0 ? (
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="text-[15px] leading-relaxed text-foreground/80"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {item.tags ? (
                  <p className="mt-3 text-[13px] text-muted-foreground">
                    {item.tags}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <p className="mt-14 text-[15px]">
        <Link href="/" className="link">
          Back to the work
        </Link>
      </p>
    </main>
  );
}
