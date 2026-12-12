import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

/**
 * Cormorant for display — a high-contrast garalde that carries the editorial
 * weight without tipping into wedding-invitation territory.
 * Jost for UI — a geometric grotesk that stays quiet under it.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  // Points at the demo, not at vanity.pk. This build is not that shop, and
  // emitting their domain in our link previews would imply it was.
  metadataBase: new URL("https://vanityheadless.vercel.app"),
  title: {
    default: "Vanity — Pakistan's trusted bra brand",
    template: "%s · Vanity",
  },
  description:
    "Wire-free cotton bras made for everyday comfort. Sizes 32 to 50, cups A to DD. Free delivery over Rs 4,000, cash on delivery across Pakistan.",
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "Vanity",
  },
  // Unapproved demo of a real brand's storefront. See the note in
  // app/robots.ts: this, robots.ts and the vercel.json header flip together.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the inline script below strips `no-js` from
    // this element before React hydrates, so the class list legitimately
    // differs between server and client.
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} no-js`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Removes the .no-js class before paint. Anything that fades in on
          scroll stays visible if JavaScript fails, rather than leaving a
          blank page — see the `html.no-js .reveal` rule in globals.css.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.remove('no-js')`,
          }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>

        <AnnouncementBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
