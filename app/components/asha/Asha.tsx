export type AshaMood = "idle" | "hello" | "think" | "happy";

/** Asha, maskot asisten BrandCore, sama dengan di admin CorePR. Geraknya lewat CSS (asha.css). */
export default function Asha({ mood = "idle", size = 44 }: { mood?: AshaMood; size?: number }) {
  return <svg className={"asha asha-" + mood} viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" focusable="false">
    <ellipse className="asha-shadow" cx="60" cy="113" rx="27" ry="4" />
    <g className="asha-all">
      <g className="asha-antenna">
        <path className="asha-line" d="M60 27C60 19 65 17 65 12" />
        <circle className="asha-bulb" cx="65.5" cy="10" r="6" />
        <path className="asha-signal" d="M77 3.500Q81 10 77 16.500M54 3.500Q50 10 54 16.5" />
      </g>
      <path className="asha-dark" d="M43 100q-9 0-10 8q0 3 4 3h13q4 0 4-4v-7zM77 100q9 0 10 8q0 3-4 3h-13q-4 0-4-4v-7z" />
      <path className="asha-dark asha-arm-left" d="M23 68C12 68 7 77 10 85c2 5 8 4 10 0 2-5 5-7 8-8z" />
      <path className="asha-dark asha-arm-right" d="M97 68c11 0 16 9 13 17-2 5-8 4-10 0-2-5-5-7-8-8z" />
      <path className="asha-body" d="M60 25C86 25 101 43 101 67C101 92 85 106 60 106S19 92 19 67C19 43 34 25 60 25Z" />
      <path className="asha-shine" d="M34 43Q41 34 51 32" />
      <path className="asha-face" d="M60 41C80 41 90 50 90 64S79 87 60 87S30 78 30 64S40 41 60 41Z" />
      <g className="asha-cheek"><ellipse cx="38.5" cy="73" rx="5" ry="3.5" /><ellipse cx="81.5" cy="73" rx="5" ry="3.5" /></g>
      {mood === "happy"
        ? <path className="asha-ink" d="M40 64Q46.5 55 53 64M67 64Q73.5 55 80 64" />
        : <g className="asha-eyes"><ellipse cx="46.5" cy="61.5" rx="6.5" ry="8" /><ellipse cx="73.5" cy="61.5" rx="6.5" ry="8" /><circle className="asha-glint" cx="49" cy="58" r="2.6" /><circle className="asha-glint" cx="76" cy="58" r="2.6" /></g>}
      {mood === "think" ? <ellipse className="asha-mouth-o" cx="60" cy="77" rx="3" ry="3.5" />
        : mood === "idle" ? <path className="asha-ink" d="M54 74.500Q60 80 66 74.5" />
        : <path className="asha-mouth" d="M52 73H68Q67 83 60 83T52 73Z" />}
    </g>
  </svg>;
}
