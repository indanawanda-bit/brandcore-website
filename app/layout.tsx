import type { Metadata, Viewport } from "next";
import "./globals.css";
import ScrollEffects from "./components/ScrollEffects";
import SiteLayout from "./components/SiteLayout";
import { LOGO_URL, SEO, SITE_URL, WA_NUMBER } from "./lib/seo";

const home = SEO[""];

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8f2638"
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
  icons: { icon: [{ url: LOGO_URL, type: "image/png" }], shortcut: [LOGO_URL], apple: [{ url: LOGO_URL, type: "image/png" }] },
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
      "@id": `${SITE_URL}/#organization`,
      name: "BrandCore Indonesia",
      legalName: "PT Brand Core Indonesia",
      alternateName: "BrandCore",
      description: "Digital PR Agency dan agency PR di Indonesia untuk press release, distribusi media online, media monitoring, SEO, dan manajemen reputasi.",
      url: SITE_URL,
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
  return <html lang="id">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="preconnect" href="https://apps.brandcore.id" />
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;700;800&display=swap" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
    </head>
    <body><SiteLayout>{children}</SiteLayout><ScrollEffects /></body>
  </html>;
}
