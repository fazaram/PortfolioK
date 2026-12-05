import type { Metadata, Viewport } from "next";
import { SITE } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.site.url),
  title: SITE.site.title,
  description: SITE.site.description,
  openGraph: {
    type: "website",
    title: SITE.site.title,
    description: SITE.site.description,
    url: SITE.site.url,
    images: [{ url: SITE.site.ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.site.title,
    description: SITE.site.description,
    images: [SITE.site.ogImage],
  },
  icons: {
    icon: [{ url: "/assets/img/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/assets/img/icon-192.svg" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
  colorScheme: "light dark",
};

const antiFlashScript = `
(function () {
  var el = document.documentElement;
  try {
    var saved = localStorage.getItem("theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    el.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
    var p = localStorage.getItem("palette");
    if (["slate","forest","sunset","violet","rose","ocean","mono"].indexOf(p) > -1) el.setAttribute("data-palette", p);
    var s = localStorage.getItem("style");
    if (["soft","flat"].indexOf(s) > -1) el.setAttribute("data-style", s);
  } catch (e) {}
})();
`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.hero.name,
  url: SITE.site.url,
  sameAs: ["https://linkedin.com/in/kamelia-putri-1848bb362/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={SITE.site.locale}
      data-palette={SITE.theme.palette}
      data-style={SITE.theme.style}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: antiFlashScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
