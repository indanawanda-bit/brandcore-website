import Link from "next/link";
import { SEO } from "../lib/seo";

export default function Breadcrumbs({ path }: { path: string }) {
  const parts = path.split("/");
  const crumbs: { href: string; name: string }[] = [];
  let acc = "";
  for (const p of parts) {
    acc = acc ? `${acc}/${p}` : p;
    if (SEO[acc]) crumbs.push({ href: `/${acc}`, name: SEO[acc].name });
  }
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><div className="shell">
    <Link href="/">Beranda</Link>
    {crumbs.map((c, i) => <span key={c.href}><i aria-hidden="true">/</i>{i === crumbs.length - 1 ? <b aria-current="page">{c.name}</b> : <Link href={c.href}>{c.name}</Link>}</span>)}
  </div></nav>;
}
