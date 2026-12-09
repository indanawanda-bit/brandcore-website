import type { Faq } from "../lib/seo";

export default function FaqSection({ faq, title = "Pertanyaan yang sering ditanyakan" }: { faq: Faq[]; title?: string }) {
  return <section className="faq-section" aria-labelledby="faq-title">
    <div className="eyebrow">FAQ</div>
    <h2 id="faq-title">{title}</h2>
    <div className="faq-list">
      {faq.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
    </div>
  </section>;
}
