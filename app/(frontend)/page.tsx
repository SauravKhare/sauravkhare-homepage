import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getHomePageData } from "@/lib/content";
import { LocalTime } from "@/components/layout/local-time";

export default async function Home() {
  const data = await getHomePageData();
  const { intro, projects, experience, posts, contact, copy, sections } = data;

  return (
    <main className="mx-auto max-w-[44rem] px-6 pb-4 sm:px-8">
      {sections.hero ? (
        <section
          id="top"
          aria-labelledby="intro-heading"
          className="mt-20 sm:mt-28"
        >
          <p className="rise label text-muted-foreground">{intro.role}</p>
          <h1
            id="intro-heading"
            className="rise display mt-6 text-[clamp(2.75rem,8vw,4.75rem)] text-balance"
            style={{ animationDelay: "90ms" }}
          >
            {intro.name}
          </h1>
          {intro.lead || intro.secondary ? (
            <div
              className="rise mt-8 max-w-[34rem] text-[1.0625rem] leading-[1.65] text-foreground/80 sm:text-[1.125rem]"
              style={{ animationDelay: "180ms" }}
            >
              {intro.lead ? <p className="text-pretty">{intro.lead}</p> : null}
              {intro.secondary ? (
                <p className="mt-4 whitespace-pre-line text-pretty text-muted-foreground">
                  {intro.secondary}
                </p>
              ) : null}
            </div>
          ) : null}
          <p
            className="rise mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted-foreground"
            style={{ animationDelay: "270ms" }}
          >
            <span className="inline-flex items-center gap-2 text-foreground/85">
              <span className="mark-dot" aria-hidden="true" />
              {intro.availability}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-border sm:block"
            />
            <span>
              {intro.location} —{" "}
              <LocalTime
                timeZone={intro.timeZone}
                label={intro.timeZoneLabel}
              />
            </span>
          </p>
        </section>
      ) : null}

      {sections.work && projects.length > 0 ? (
        <section
          id="work"
          aria-labelledby="work-label"
          className="mt-20 scroll-mt-16 sm:mt-28"
        >
          <h2
            id="work-label"
            className="section-title text-[clamp(1.625rem,3.5vw,2rem)]"
          >
            {copy.workHeading}
          </h2>

          <ul className="mt-5 flex flex-col">
            {projects.map((project) => (
              <li
                key={`${project.title}-${project.year}`}
                className="flex flex-col gap-1.5 border-t border-border/70 py-6 first:border-t-0 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <div>
                  <h3 className="display text-[1.375rem] sm:text-[1.5rem]">
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="link group inline-flex items-baseline gap-1.5"
                      >
                        {project.title}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 self-center text-mark transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p className="mt-2 max-w-[34rem] text-[15px] leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>
                {project.year ? (
                  <span className="shrink-0 text-[13px] text-muted-foreground tabular-nums sm:text-right">
                    {project.year}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {sections.experience && experience.length > 0 ? (
        <section
          id="experience"
          aria-labelledby="experience-label"
          className="mt-20 scroll-mt-16 sm:mt-28"
        >
          <h2
            id="experience-label"
            className="section-title text-[clamp(1.625rem,3.5vw,2rem)]"
          >
            {copy.experienceHeading}
          </h2>

          <ol className="mt-5 flex flex-col">
            {experience.map((role) => (
              <li
                key={`${role.company}-${role.role}`}
                className="border-t border-border/70 py-6 first:border-t-0 first:pt-0 last:pb-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-[1.0625rem] font-medium">
                    {role.role}{" "}
                    <span className="text-muted-foreground">
                      —{" "}
                      {role.link ? (
                        <a
                          href={role.link}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="transition-colors hover:text-foreground"
                        >
                          {role.company}
                        </a>
                      ) : (
                        role.company
                      )}
                    </span>
                  </h3>
                  {role.period ? (
                    <span className="shrink-0 text-[13px] text-muted-foreground tabular-nums">
                      {role.period}
                    </span>
                  ) : null}
                </div>
                {role.description ? (
                  <p className="mt-2 max-w-[34rem] text-[15px] leading-relaxed text-muted-foreground">
                    {role.description}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>

          <p className="mt-7 text-[15px]">
            <Link href="/resume" className="link">
              {copy.fullResumeLabel}
            </Link>
          </p>
        </section>
      ) : null}

      {sections.writing && posts.length > 0 ? (
        <section
          id="writing"
          aria-labelledby="writing-label"
          className="mt-20 scroll-mt-16 sm:mt-28"
        >
          <h2
            id="writing-label"
            className="section-title text-[clamp(1.625rem,3.5vw,2rem)]"
          >
            {copy.writingHeading}
          </h2>

          <ul className="mt-5 flex flex-col">
            {posts.map((post) => (
              <li
                key={post.slug}
                className="flex flex-col gap-1.5 border-t border-border/70 py-6 first:border-t-0 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <div>
                  <h3 className="display text-[1.25rem] sm:text-[1.375rem]">
                    <Link href={`/blog/${post.slug}`} className="link">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-[34rem] text-[15px] leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                </div>
                <span className="shrink-0 text-[13px] text-muted-foreground tabular-nums sm:text-right">
                  {post.date}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-7 text-[15px]">
            <Link href="/blog" className="link">
              {copy.allWritingLabel}
            </Link>
          </p>
        </section>
      ) : null}

      {sections.contact ? (
        <section
          id="contact"
          aria-labelledby="contact-label"
          className="mt-20 scroll-mt-16 sm:mt-28"
        >
          <h2
            id="contact-label"
            className="section-title text-[clamp(1.625rem,3.5vw,2rem)]"
          >
            {copy.contactHeading}
          </h2>
          {contact.body ? (
            <p className="mt-5 max-w-[34rem] text-[1.0625rem] leading-relaxed text-foreground/80">
              {contact.body}
            </p>
          ) : null}
          <p className="mt-7">
            <a
              href={`mailto:${contact.email}`}
              className="display inline-block text-[clamp(1.5rem,4.5vw,2.25rem)] underline decoration-1 underline-offset-[6px] decoration-foreground/25 transition-colors hover:decoration-foreground"
            >
              {contact.email}
            </a>
          </p>
        </section>
      ) : null}
    </main>
  );
}
