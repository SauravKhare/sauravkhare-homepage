"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import type { ArchiveView } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ArchiveModal({
  open,
  onClose,
  archive,
}: {
  open: boolean;
  onClose: () => void;
  archive: ArchiveView;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeEntry =
    activeIndex === null ? null : archive.records[activeIndex];
  const activeScreenshot = activeEntry?.screenshot ?? null;
  const eyebrow = archive.eyebrow || "Earlier versions";
  const heading = archive.heading || "the archive.";
  const description =
    archive.description ||
    "Every past shape of this site, kept exactly as it was. Open any one to step into that build.";
  const footer =
    archive.footer ||
    "Archived snapshots, hosted separately. Some interactions may differ from the original.";

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          setActiveIndex(null);
          onClose();
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-archive-bg" />
        <Dialog.Content className="archive-screen archive-in fixed inset-0 z-[100] overflow-y-auto overscroll-contain focus:outline-none">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 hidden sm:block"
          >
            <div className="mx-auto h-full max-w-[44rem] border-x border-archive-fg/[0.08]" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none fixed right-8 top-1/2 z-20 hidden w-[228px] -translate-y-1/2 xl:block"
          >
            <div
              className={cn(
                "border border-archive-fg/15 bg-archive-bg transition-all duration-300",
                activeScreenshot
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              )}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-archive-bg">
                {archive.records.map((entry, index) =>
                  entry.screenshot ? (
                    <Image
                      key={`${entry.index}-${entry.label}`}
                      src={entry.screenshot.url}
                      alt=""
                      fill
                      sizes="228px"
                      className={cn(
                        "object-cover object-top transition-opacity duration-300",
                        activeIndex === index ? "opacity-100" : "opacity-0"
                      )}
                    />
                  ) : null
                )}
              </div>
              <div className="flex items-baseline justify-between gap-2 border-t border-archive-fg/15 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-archive-fg/50">
                <span>{activeEntry?.label ?? ""}</span>
                <span>{activeEntry?.year ?? ""}</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-auto flex min-h-full max-w-[44rem] flex-col px-6 py-8 sm:px-8 sm:py-10">
            <div className="archive-rise flex items-center justify-between">
              <p className="label text-archive-fg/55">{eyebrow}</p>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close archive"
                  className="group -mr-2 inline-flex items-center gap-2.5 px-2 py-1 text-[13px] text-archive-fg/60 transition-colors hover:text-archive-fg focus-visible:text-archive-fg focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-archive-fg/50"
                >
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.14em]"
                    aria-hidden="true"
                  >
                    Esc
                  </span>
                  <X
                    className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90"
                    aria-hidden="true"
                  />
                </button>
              </Dialog.Close>
            </div>

            <header
              className="archive-rise mt-12 sm:mt-16"
              style={{ animationDelay: "80ms" }}
            >
              <Dialog.Title className="section-title text-[clamp(2.75rem,8vw,5rem)]">
                {heading}
                <span className="ml-2 align-super font-sans text-[0.24em] font-normal not-italic tracking-normal opacity-45">
                  ({archive.records.length})
                </span>
              </Dialog.Title>
              {description ? (
                <Dialog.Description className="mt-5 max-w-[32rem] text-pretty text-[1.0625rem] leading-[1.65] text-archive-fg/65">
                  {description}
                </Dialog.Description>
              ) : null}
            </header>

            <div className="relative mt-10 sm:mt-12">
              {archive.helperText ? (
                <p
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-60 top-10 hidden w-44 -rotate-2 text-right font-serif text-[15px] italic leading-snug text-mark xl:block"
                >
                  {archive.helperText}
                </p>
              ) : null}

              <ul className="border-t border-archive-fg/15">
                {archive.records.map((entry, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <li
                      key={`${entry.index}-${entry.label}`}
                      className="archive-rise border-b border-archive-fg/15"
                      style={{ animationDelay: `${180 + index * 70}ms` }}
                    >
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        onMouseEnter={() => setActiveIndex(index)}
                        onMouseLeave={() =>
                          setActiveIndex((current) =>
                            current === index ? null : current
                          )
                        }
                        onFocus={() => setActiveIndex(index)}
                        onBlur={() =>
                          setActiveIndex((current) =>
                            current === index ? null : current
                          )
                        }
                        className={cn(
                          "-mx-4 flex items-baseline gap-4 px-4 py-5 transition-colors duration-200 focus-visible:bg-archive-fg focus-visible:text-archive-bg focus-visible:outline-none sm:gap-6 sm:py-6",
                          isActive && "bg-archive-fg text-archive-bg"
                        )}
                      >
                        <span
                          className="w-7 flex-none font-serif text-[0.9375rem] tracking-[0.06em] opacity-45"
                          aria-hidden="true"
                        >
                          {entry.index}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <span className="inline-flex items-baseline gap-2">
                              <span className="display text-[1.375rem] sm:text-[1.625rem]">
                                {entry.label}
                              </span>
                              <ArrowUpRight
                                className={cn(
                                  "h-3.5 w-3.5 flex-none self-center transition-all duration-200",
                                  isActive
                                    ? "-translate-y-0.5 translate-x-0.5 text-mark-deep"
                                    : "text-mark"
                                )}
                                aria-hidden="true"
                              />
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-45">
                              {entry.year}
                            </span>
                          </span>
                          <span className="mt-2 block max-w-md text-pretty text-sm leading-relaxed opacity-60">
                            {entry.description}
                          </span>
                          {entry.screenshot ? (
                            <span className="relative mt-4 block aspect-[4/3] w-full max-w-[28rem] overflow-hidden border border-archive-fg/15 xl:hidden">
                              <Image
                                src={entry.screenshot.url}
                                alt={
                                  entry.screenshot.alt ||
                                  `${entry.label} homepage screenshot`
                                }
                                fill
                                sizes="(min-width: 640px) 28rem, calc(100vw - 4rem)"
                                className="object-cover object-top"
                              />
                            </span>
                          ) : null}
                        </span>
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {footer ? (
              <p className="mt-auto pt-10 pb-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] opacity-40">
                {footer}
              </p>
            ) : null}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
