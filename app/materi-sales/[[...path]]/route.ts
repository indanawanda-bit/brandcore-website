import type { NextRequest } from "next/server";
import { SALES_PATH } from "../../lib/sales-session";

export const dynamic = "force-dynamic";

const OLD = "/materi-sales";
const COOKIES = ["bc_sales", "bc_materi_sales"];

/** Alamat lama ruang kerja sales. Diarahkan permanen ke /sales; yang masih masuk ikut dipindahkan supaya tidak perlu login ulang. */
export function GET(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const headers = new Headers({ Location: `${SALES_PATH}${pathname.slice(OLD.length)}${search}`, "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow, noarchive" });
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  for (const name of COOKIES) {
    const value = request.cookies.get(name)?.value;
    if (!value || !/^[\w.-]+$/.test(value)) continue;
    headers.append("Set-Cookie", `${name}=${value}; Path=${SALES_PATH}; Max-Age=${60 * 60 * 24 * 30}; HttpOnly; SameSite=Lax${secure}`);
    headers.append("Set-Cookie", `${name}=; Path=${OLD}; Max-Age=0; HttpOnly; SameSite=Lax${secure}`);
  }
  return new Response(null, { status: 301, headers });
}
