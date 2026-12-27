import { Fragment } from "react";
import { Check } from "./Icons";
import { COMPARE, PLANS, type Cell } from "../lib/plans";

function Value({ v }: { v: Cell }) {
  if (v === true) return <><Check size={18} aria-hidden="true" /><span className="sr-only">Termasuk</span></>;
  if (v === false) return <><span className="pc-no" aria-hidden="true">–</span><span className="sr-only">Tidak termasuk</span></>;
  return <b>{v}</b>;
}

/** Tabel isi tiap paket CorePR. Di HP nama fitur naik ke atas dan nilainya berjajar di bawahnya, jadi role ditulis eksplisit. */
export default function PlanCompare() {
  const hot = (i: number) => PLANS[i].featured ? "pc-hot" : undefined;
  return <div className="pc" id="isi-paket">
    <h3 id="isi-paket-title">Bandingkan isi tiap paket</h3>
    <table role="table" aria-labelledby="isi-paket-title">
      <thead role="rowgroup"><tr role="row">
        <th role="columnheader" scope="col"><span className="sr-only">Fitur</span></th>
        {PLANS.map((p, i) => <th role="columnheader" scope="col" key={p.name} className={hot(i)}>{p.name}</th>)}
      </tr></thead>
      <tbody role="rowgroup">{COMPARE.map(g => <Fragment key={g.title}>
        <tr role="row" className="pc-group"><th role="rowheader" scope="rowgroup" colSpan={PLANS.length + 1}>{g.title}</th></tr>
        {g.rows.map(r => <tr role="row" key={r.label}>
          <th role="rowheader" scope="row">{r.label}{r.hint && <small>{r.hint}</small>}</th>
          {r.cells.map((v, i) => <td role="cell" key={PLANS[i].name} className={hot(i)}><Value v={v} /></td>)}
        </tr>)}
      </Fragment>)}</tbody>
    </table>
  </div>;
}
