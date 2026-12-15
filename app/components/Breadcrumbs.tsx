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
  return <nav className="crumbs" aria-label="Breadcrumb"><ol>
    <li><Link href="/">Beranda</Link></li>
    {crumbs.map((c, i) => <li key={c.href}>{i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.href}>{c.name}</Link>}</li>)}
  </ol></nav>;
}
