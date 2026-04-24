/**
 * layout.tsx — Root application layout
 *
 * SSG / SEO notes:
 *   - `metadata` export is consumed by Next.js to inject <title> and
 *     <meta name="description"> into every page's <head> automatically.
 *   - Google Fonts are loaded here via a <link> in the <head> so all
 *     components can use Cormorant Garamond and Montserrat without
 *     per-component imports.
 *   - The `lang="en"` attribute on <html> is important for screen readers
 *     and search engine language detection.
 */

import type { Metadata } from "next";
import "./globals.css";

/* ── SEO Metadata
   Next.js App Router reads this export and renders the appropriate <head>
   tags. This is the primary SEO lever for the static page. */
export const metadata: Metadata = {
  title: "Infinium – Affiliate Programme | Luxury Travel Concierge",
  description:
    "Join the Infinium private affiliate programme. Connect discerning travellers with extraordinary luxury experiences and earn a generous, structured reward.",
  /* Open Graph tags — controls how the page appears when shared on social */
  openGraph: {
    title: "Infinium – Affiliate Programme",
    description:
      "A select affiliate programme for well-connected individuals who understand the language of luxury travel.",
    url: "https://www.infinium.lifestyle",
    siteName: "Infinium",
    type: "website",
  },
  /* Twitter card */
  twitter: {
    card: "summary_large_image",
    title: "Infinium – Affiliate Programme",
    description:
      "Join the Infinium private affiliate programme for luxury travel concierge.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/*
          Google Fonts preconnect + stylesheet.
          Preconnect hints tell the browser to open the TCP/TLS handshake
          early, reducing font load latency.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
