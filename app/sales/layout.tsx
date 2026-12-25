import type { Metadata } from "next";
import "./ruang-kerja.css";

/** Khusus tim: tidak pernah masuk mesin pencari dan tidak ditautkan dari menu. */
export const metadata: Metadata = {
  title: "Ruang kerja sales",
  description: "Halaman khusus tim BrandCore.",
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false } }
};

export default function SalesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
