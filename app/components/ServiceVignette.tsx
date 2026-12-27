import { MEDIA_NETWORK, mediaFavicon } from "../lib/media";

/** Ilustrasi kecil di sudut kartu layanan utama: naskah ditulis, logo media berjalan, grafik naik. */
export default function ServiceVignette({ href }: { href: string }) {
  if (href === "/jasa-press-release") return <span className="sv sv-write" aria-hidden="true"><i /><i /><i /></span>;
  if (href === "/jasa-distribusi-media") { const m = MEDIA_NETWORK.slice(0, 8); return <span className="sv sv-media" aria-hidden="true"><span>{[...m, ...m].map(([n, d], i) => <img key={i} src={mediaFavicon(d)} alt={i < m.length ? "Logo " + n : ""} width="22" height="22" />)}</span></span>; }
  if (href === "/products/corepr") return <span className="sv sv-chart" aria-hidden="true">{[38, 56, 46, 72, 64, 100].map((h, i) => <i key={i} style={{ height: h + "%", animationDelay: i * 0.12 + "s" }} />)}</span>;
  return null;
}
