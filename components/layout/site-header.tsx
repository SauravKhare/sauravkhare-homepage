"use client";

import { useState } from "react";
import Link from "next/link";
import type { ArchiveView, NavLink } from "@/lib/content";
import { ArchiveModal } from "@/components/archive/archive-modal";
import { ThemeToggle } from "@/components/theme/theme-toggle";

function NavItem({ link, className }: { link: NavLink; className: string }) {
  if (/^https?:\/\//.test(link.href)) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noreferrer noopener"
        className={className}
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

export function SiteHeader({
  siteName,
  brandHref,
  navLinks,
  archive,
}: {
  siteName: string;
  brandHref: string;
  navLinks: NavLink[];
  archive: ArchiveView | null;
}) {
  const [archiveOpen, setArchiveOpen] = useState(false);

  return (
    <>
      <header className="mx-auto flex max-w-[44rem] flex-wrap items-baseline justify-between gap-x-6 gap-y-3 px-6 pt-8 sm:px-8 sm:pt-10">
        <Link
          href={brandHref}
          className="display text-[1.0625rem] tracking-[-0.01em]"
        >
          {siteName}
        </Link>
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-baseline gap-x-4 gap-y-2 text-[13px] text-muted-foreground sm:gap-x-5"
        >
          {navLinks.map((link) => (
            <NavItem
              key={`${link.label}-${link.href}`}
              link={link}
              className="transition-colors hover:text-foreground"
            />
          ))}
          {archive ? (
            <button
              type="button"
              onClick={() => setArchiveOpen(true)}
              aria-label="Open the archive of earlier versions of this site"
              aria-haspopup="dialog"
              aria-expanded={archiveOpen}
              className="transition-colors hover:text-foreground"
            >
              Archive
            </button>
          ) : null}
          <ThemeToggle />
        </nav>
      </header>

      {archive ? (
        <ArchiveModal
          open={archiveOpen}
          onClose={() => setArchiveOpen(false)}
          archive={archive}
        />
      ) : null}
    </>
  );
}
