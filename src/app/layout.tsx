import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Caveat, JetBrains_Mono, Nunito } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FEED_TYPES, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// Canonical URLs are set per page; a canonical here would be inherited by every page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "ko_KR",
  },
  verification: {
    google: "87eF-OQLcdjQHrfwcKJ41fUFe7kS0koHQRWLyjY11qM",
  },
  twitter: { card: "summary_large_image" },
  alternates: { types: FEED_TYPES },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${nunito.variable} ${caveat.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only rounded-md bg-butter px-4 py-2 font-semibold focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
        >
          본문으로 건너뛰기
        </a>
        <SiteHeader />
        <main
          id="main"
          className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8"
        >
          {children}
        </main>
        <footer className="border-t border-line">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-lg font-extrabold text-ink">
                Wobble Doodle.
              </span>
              <span>A little wobbly, a lot curious.</span>
            </p>
            <p>© 2026 BChoung. All rights reserved.</p>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
