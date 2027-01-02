import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";
import JsonLd from "./JsonLd";
import PageStory from "./PageStory";
import Write from "./Write";
import { WA_URL, pageLd } from "../lib/seo";

export const waLink = (text: string) => WA_URL + "?text=" + encodeURIComponent(text);

/** Kerangka halaman di menu Kenali Kami: pembuka dengan ilustrasi di kanan, lalu isi. */
export default function KenaliPage({ path, title, lead, actions, face, extraLd, children }: { path: string; title: string; lead: string; actions?: ReactNode; face: ReactNode; extraLd?: object[]; children: ReactNode }) {
  const baseLd = pageLd(path);
  const ld = extraLd?.length ? { ...baseLd, "@graph": [...baseLd["@graph"], ...extraLd] } : baseLd;
  return <main className="page-story">
    <JsonLd data={ld} />
    <section className="page-hero"><div className="shell">
      <Breadcrumbs path={path} />
      <div className="kr-hero">
        <div><h1><Write now text={title} /></h1><p className="lead">{lead}</p>{actions && <div className="actions">{actions}</div>}</div>
        {face}
      </div>
    </div></section>
    {children}
    <PageStory />
  </main>;
}

export function Block({ id, title, lead, tint, children }: { id: string; title: string; lead?: string; tint?: boolean; children: ReactNode }) {
  return <section className={"section" + (tint ? " section-tint" : "")} aria-labelledby={id}><div className="shell">
    <div className="section-head" data-reveal><h2 className="section-title" id={id}><Write text={title} /></h2>{lead && <p>{lead}</p>}</div>
    {children}
  </div></section>;
}
