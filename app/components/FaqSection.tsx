import type { Faq } from "../lib/seo";
import { Plus } from "./Icons";

export default function FaqSection({ faq, title = "Pertanyaan yang sering ditanyakan" }: { faq: Faq[]; title?: string }) {
  return <section className="faq" aria-labelledby="faq-title">
    <div className="faq-intro" data-reveal><h2 id="faq-title" className="section-title">{title}</h2><p>Belum menemukan jawabannya? Tanyakan langsung lewat WhatsApp atau halaman <a className="textlink" href="/contact">Kontak</a>.</p></div>
    <div className="faq-list stagger" data-reveal>
      {faq.map((f, i) => <details key={f.q} name="faq" open={i === 0}><summary>{f.q}<span className="faq-icon"><Plus size={18} aria-hidden="true" /></span></summary><div className="faq-a"><p>{f.a}</p></div></details>)}
    </div>
  </section>;
}
