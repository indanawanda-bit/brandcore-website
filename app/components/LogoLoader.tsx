"use client";

import { useEffect, useRef } from "react";
import { calmMotion, playLogo } from "../lib/logo-motion";

/** Tanda memuat: logo BrandCore yang berulang menjadi tanda seru. Selalu dampingi dengan tulisan. */
export default function LogoLoader({ size = 40 }: { size?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => canvas.current && !calmMotion() ? playLogo(canvas.current, { loop: true }) : undefined, []);
  return <span className="logo-loader" style={{ height: size }} aria-hidden="true">
    <img src="/brandcore-logo.png" alt="" width="138" height="155" /><canvas ref={canvas} />
  </span>;
}
