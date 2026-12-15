import type { Faq } from "../lib/seo";
import { Plus } from "./Icons";

export default function FaqSection({ faq, title = "Pertanyaan yang sering ditanyakan" }: { faq: Faq[]; title?: string }) {
  return <section className="faq" aria-labelledby="faq-title">
    <div className="faq-intro"><h2 id="faq-title" className="section-title">{title}</h2><p>Belum menemukan jawabannya? Tanyakan langsung lewat WhatsApp atau halaman <a className="textlink" href="/contact">Kontak</a>.</p></div>
    <div className="faq-list">
      {faq.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}<Plus className="faq-icon" size={18} aria-hidden="true" /></summary><p>{f.a}</p></details>)}
    </div>
  </section>;
}
