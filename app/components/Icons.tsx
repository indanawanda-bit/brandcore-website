import { ArrowRight, ArrowUpRight, Check, Plus, Newspaper, Send, LayoutDashboard, Lightbulb, Radar, Search, ShieldCheck, Megaphone, Database, Building2, Landmark, Eye, Target, FileText, Receipt, Pause, Play, Users, Route, Scale, CircleHelp, Store, Briefcase, X, Instagram, Mail, MapPin, type LucideIcon } from "lucide-react";

export { X, ArrowRight, ArrowUpRight, Check, Plus, Building2, Landmark, Eye, Target, FileText, Receipt, Pause, Play, Users, Newspaper, Instagram, Mail, MapPin };

/** Ikon tiap layanan, dipakai di beranda, menu, dan halaman layanan. */
export const SERVICE_ICONS: Record<string, LucideIcon> = {
  "/jasa-press-release": Newspaper,
  "/jasa-distribusi-media": Send,
  "/products/corepr": LayoutDashboard,
  "/services/pr-consulting": Lightbulb,
  "/services/media-intelligence": Radar,
  "/services/seo": Search,
  "/services/reputation-management": ShieldCheck,
  "/services/digital-campaign": Megaphone,
  "/services/digital-intelligence": Database,
  "/industries/corporate": Building2,
  "/industries/government": Landmark,
  "/about": Users,
  "/perjalanan-rilis": Route,
  "/press-release-atau-advertorial": Scale,
  "/kalau-berita-tidak-tayang": CircleHelp,
  "/untuk-pemilik-media": Store,
  "/karier": Briefcase
};

export function ServiceIcon({ href, size = 22 }: { href: string; size?: number }) {
  const I = SERVICE_ICONS[href] || FileText;
  return <I size={size} strokeWidth={1.75} aria-hidden="true" />;
}

export function WhatsApp({ className, size = 18 }: { className?: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className={className}><path fill="currentColor" d="M16.04 3C8.9 3 3.1 8.78 3.1 15.9c0 2.27.6 4.49 1.74 6.44L3 29l6.84-1.79a12.98 12.98 0 0 0 6.2 1.57c7.13 0 12.94-5.79 12.94-12.9A12.8 12.8 0 0 0 25.2 6.7 12.86 12.86 0 0 0 16.04 3Zm0 23.6a10.75 10.75 0 0 1-5.48-1.5l-.39-.23-4.06 1.06 1.08-3.95-.25-.4a10.68 10.68 0 0 1-1.65-5.68c0-5.93 4.82-10.75 10.76-10.75 2.87 0 5.57 1.12 7.6 3.15a10.68 10.68 0 0 1 3.15 7.6c0 5.93-4.82 10.75-10.76 10.75Zm5.9-8.05c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.68 0 1.59 1.16 3.12 1.32 3.33.16.22 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.62-.37Z" /></svg>;
}
