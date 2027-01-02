import type { Metadata, Viewport } from "next";
import "./globals.css";
import Motion from "./components/Motion";
import localFont from "next/font/local";
import SiteLayout from "./components/SiteLayout";
import { ADDRESS_LD, LOGO_URL, OG_IMAGE_URL, SEO, SITE_URL, SOCIAL_URLS, WA_NUMBER } from "./lib/seo";

const home = SEO[""];
const homeTitle = `BrandCore: ${home.title}`;
/* Font disimpan di repo (bukan diunduh dari Google saat build) supaya build Vercel tidak gagal bila Google Fonts bermasalah. */
const sans = localFont({ src: "./fonts/schibsted-grotesk-latin.woff2", weight: "400 700", variable: "--font-sans", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#92283a"
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: homeTitle,
    template: "%s | BrandCore"
  },
  description: home.description,
  keywords: home.keywords,
  applicationName: "BrandCore Indonesia",
  authors: [{ name: "BrandCore Indonesia", url: SITE_URL }],
  creator: "PT Brand Core Indonesia",
  publisher: "PT Brand Core Indonesia",
  alternates: { canonical: SITE_URL },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "BrandCore Indonesia",
    url: SITE_URL,
    title: homeTitle,
    description: home.description,
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "BrandCore Indonesia — Jasa Press Release & Digital PR Agency" }]
  },
  twitter: { card: "summary_large_image", title: homeTitle, description: home.description, images: [OG_IMAGE_URL] },
  // Ikon harus dari domain ini sendiri dan kotak, supaya terbaca Google untuk hasil pencarian.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-48.png", type: "image/png", sizes: "48x48" }
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  }
};

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      foundingDate: "2020",
      "@id": `${SITE_URL}/#organization`,
      name: "BrandCore Indonesia",
      legalName: "PT Brand Core Indonesia",
      alternateName: "BrandCore",
      description: "Digital PR Agency dan platform distribusi press release di Indonesia untuk publikasi 5.000+ media online, advertorial, media monitoring, SEO, dan manajemen reputasi.",
      url: SITE_URL,
      sameAs: SOCIAL_URLS,
      logo: { "@type": "ImageObject", url: LOGO_URL, width: 552, height: 620 },
      image: { "@type": "ImageObject", url: OG_IMAGE_URL, width: 1200, height: 630 },
      email: "info@brandcore.id",
      telephone: `+${WA_NUMBER}`,
      address: ADDRESS_LD,
      areaServed: { "@type": "Country", name: "Indonesia" },
      knowsAbout: ["Digital PR", "Public Relations", "Jasa Press Release", "Publikasi Media Online", "Media Placement", "Advertorial", "Distribusi Media", "Media Monitoring", "SEO", "Manajemen Reputasi"],
      contactPoint: [{ "@type": "ContactPoint", contactType: "customer service", telephone: `+${WA_NUMBER}`, email: "business@brandcore.id", availableLanguage: ["id", "en"] }]
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "BrandCore Indonesia",
      alternateName: "BrandCore",
      inLanguage: "id-ID",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/katalog-media?q={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" className={sans.variable} suppressHydrationWarning>
    <head>
      <link rel="preconnect" href="https://apps.brandcore.id" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
    </head>
    <body><SiteLayout>{children}</SiteLayout><Motion /></body>
  </html>;
}
