/** Judul bagian. (Nama komponen dipertahankan agar impor lama tetap berlaku.) */
export default function Sign({ title, id, level = 2 }: { title: string; id?: string; level?: 1 | 2 | 3; dir?: string; tone?: string }) {
  const H = (`h${level}`) as "h1" | "h2" | "h3";
  return <H id={id} className="section-title">{title}</H>;
}
