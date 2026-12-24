import Link from "next/link";
import type { NavLink } from "@/lib/content";
import { MonumentQuote } from "@/components/layout/monument-quote";
import { FooterYear } from "@/components/layout/footer-year";

function splitQuote(quote: string): string[] {
  const words = quote.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1)
    return words.length === 1 ? words : ["PER ASPERA", "AD ASTRA"];
  const middle = Math.ceil(words.length / 2);
  return [words.slice(0, middle).join(" "), words.slice(middle).join(" ")];
}

export function SiteFooter({
  links,
  quote,
}: {
  links: NavLink[];
  quote: string;
}) {
  return (
    <footer className="mt-28">
      <div className="mx-auto max-w-[44rem] px-6 sm:px-8">
        <div className="flex flex-col gap-5 border-t border-border/70 py-8 sm:flex-row sm:items-baseline sm:justify-between">
          <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
            {links.map((link) => (
              <li key={`${link.label}-${link.href}`}>
                {link.href.startsWith("http") ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <p className="text-[13px] text-muted-foreground">
            © <FooterYear />
          </p>
        </div>
      </div>

      <div className="mt-8">
        <MonumentQuote lines={splitQuote(quote)} />
      </div>
    </footer>
  );
}
