import type { Metadata } from "next";
import { JetBrains_Mono, Nunito } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${nunito.variable} ${jetbrainsMono.variable} h-full antialiased`}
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
        <footer className="border-t border-charcoal/15">
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 px-5 py-6 text-sm text-charcoal/75 sm:px-8">
            <p className="font-display font-bold text-charcoal">
              Make. Break. Doodle.
            </p>
            <p>A little wobbly, a lot curious.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
