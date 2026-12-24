import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "@/app/(frontend)/globals.css";
import { getChromeData } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ThemeProvider } from "@/components/theme/theme-provider";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#121214" },
  ],
};

const SITE_URL = "https://sauravkhare.com";

export async function generateMetadata(): Promise<Metadata> {
  const chrome = await getChromeData();
  return buildMetadata({
    seo: chrome.seo,
    siteName: chrome.siteName,
    url: SITE_URL,
  });
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const chrome = await getChromeData();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} bg-background`}
    >
      <body className="antialiased">
        <ThemeProvider>
          <div className="min-h-screen">
            <SiteHeader
              siteName={chrome.siteName}
              brandHref={chrome.brandHref}
              navLinks={chrome.navLinks}
              archive={chrome.archive}
            />
            {children}
            <SiteFooter links={chrome.footerLinks} quote={chrome.quote} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
