import type { Metadata, Viewport } from "next";
import "./globals.css";
import Motion from "./components/Motion";
import localFont from "next/font/local";
import SiteLayout from "./components/SiteLayout";
import { LOGO_URL, SEO, SITE_URL, SOCIAL_URLS, WA_NUMBER } from "./lib/seo";

const home = SEO[""];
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
    default: `${home.title} | BrandCore`,
    template: "%s | BrandCore"
  },
  description: home.description,
  applicationName: "BrandCore Indonesia",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "BrandCore Indonesia",
    url: SITE_URL,
    title: `${home.title} | BrandCore`,
    description: home.description,
    images: [{ url: LOGO_URL, width: 138, height: 155, alt: "Logo BrandCore Indonesia" }]
  },
  twitter: { card: "summary", title: `${home.title} | BrandCore`, description: home.description, images: [LOGO_URL] },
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
      description: "Digital PR Agency dan agency PR di Indonesia untuk press release, distribusi media online, media monitoring, SEO, dan manajemen reputasi.",
      url: SITE_URL,
      sameAs: SOCIAL_URLS,
      logo: { "@type": "ImageObject", url: LOGO_URL, width: 138, height: 155 },
      image: LOGO_URL,
      email: "info@brandcore.id",
      telephone: `+${WA_NUMBER}`,
      address: { "@type": "PostalAddress", addressCountry: "ID" },
      areaServed: { "@type": "Country", name: "Indonesia" },
      knowsAbout: ["Digital PR", "Public Relations", "Press Release", "Distribusi Media", "Media Monitoring", "SEO", "Manajemen Reputasi"],
      contactPoint: [{ "@type": "ContactPoint", contactType: "customer service", telephone: `+${WA_NUMBER}`, email: "business@brandcore.id", availableLanguage: ["id", "en"] }]
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "BrandCore Indonesia",
      inLanguage: "id-ID",
      publisher: { "@id": `${SITE_URL}/#organization` }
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
