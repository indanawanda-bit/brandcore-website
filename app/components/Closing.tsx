import type { ReactNode } from "react";
import { WhatsApp } from "./Icons";
import { GatherFace } from "./StoryFaces";
import Write from "./Write";

/** Bab terakhir: semua yang tadi lewat berkumpul jadi satu kartu, lalu tombol Hubungi Kami menyala. */
export default function Closing({ title, text, href, second }: { title: string; text: string; href: string; second?: ReactNode }) {
  return <section className="section" aria-labelledby="final-title"><div className="shell"><div className="cta-panel has-actor rise" data-reveal>
    <div><h2 id="final-title"><Write text={title} /></h2><p>{text}</p></div>
    <div className="actions">
      <a className="btn btn-light btn-lg btn-lit" href={href} target="_blank" rel="noopener noreferrer"><WhatsApp size={19} /> Hubungi Kami</a>
      {second || <a className="btn btn-outline-light btn-lg" href="https://apps.brandcore.id/register">Pesan lewat CorePR</a>}
    </div>
    <div className="cta-actor"><GatherFace /></div>
  </div></div></section>;
}
