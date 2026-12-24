"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { saatDekat } from "@/lib/saat-dekat";

const PUTARAN = Math.PI * 2;
/** Sudut globe supaya garis bujur tertentu menghadap ke depan. */
const hadap = (bujur: number) => PUTARAN * 0.75 - (bujur * Math.PI) / 180;
const TUJUAN = {
  Kepahiang: { phi: hadap(102.58), theta: 0.05 },
  Eropa: { phi: hadap(10), theta: 0.6 },
};
const LAJU = 0.0028;

/** Globe yang bisa diputar bebas: ikut kursor, lalu meluncur dengan momentum saat dilepas. */
export function ExportGlobe() {
  const kanvas = useRef<HTMLCanvasElement>(null);
  const terbang = useRef<(t: keyof typeof TUJUAN) => void>(() => {});

  useEffect(() => {
    const el = kanvas.current;
    if (!el) return;
    return saatDekat(el, () => {
      if (!(el.getContext("webgl2") || el.getContext("webgl"))) return;
      const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const awal = hadap(56);
      let phi = awal, theta = 0.25, vPhi = 0, vTheta = 0, lebar = el.offsetWidth;
      let pegang: { id: number; x: number; y: number; t: number; sentuh: boolean } | null = null;
      let sasaran: { phi: number; theta: number } | null = null;
      let tahan = 0;
      let dulu = performance.now();

      const globe = createGlobe(el, {
        width: lebar * 2,
        height: lebar * 2,
        devicePixelRatio: 2,
        phi,
        theta,
        dark: 1,
        diffuse: 1.4,
        mapSamples: 16000,
        mapBrightness: 7,
        baseColor: [0.62, 0.4, 0.26],
        markerColor: [1, 0.72, 0.36],
        glowColor: [0.36, 0.21, 0.12],
        markers: [
          { location: [-3.62, 102.58], size: 0.12 },
          { location: [53.55, 9.99], size: 0.07 },
          { location: [51.92, 4.48], size: 0.07 },
          { location: [45.65, 13.78], size: 0.07 },
        ],
        onRender: (s) => {
          const kini = performance.now();
          const k = Math.min((kini - dulu) / (1000 / 60), 4);
          dulu = kini;
          if (sasaran) {
            const laju = diam ? 1 : 1 - 0.93 ** k;
            phi += (sasaran.phi - phi) * laju;
            theta += (sasaran.theta - theta) * laju;
            if (Math.abs(sasaran.phi - phi) < 0.002) {
              sasaran = null;
              tahan = kini + 3500;
            }
          } else if (!pegang) {
            phi += vPhi * k;
            theta += vTheta * k;
            // Momentum meluruh perlahan sampai kembali ke putaran santai.
            const santai = diam || kini < tahan ? 0 : LAJU;
            vPhi = santai + (vPhi - santai) * 0.965 ** k;
            vTheta *= 0.92 ** k;
          }
          theta = Math.max(-0.9, Math.min(1.1, theta));
          s.phi = phi;
          s.theta = theta;
          s.width = lebar * 2;
          s.height = lebar * 2;
        },
      });
      el.style.opacity = "1";

      terbang.current = (nama) => {
        const t = TUJUAN[nama];
        // Ambil arah putar terpendek.
        sasaran = { theta: t.theta, phi: phi + ((((t.phi - phi) % PUTARAN) + PUTARAN * 1.5) % PUTARAN) - Math.PI };
        vPhi = vTheta = 0;
      };

      const tekan = (e: PointerEvent) => {
        if (e.button) return;
        pegang = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), sentuh: e.pointerType === "touch" };
        sasaran = null;
        vPhi = vTheta = 0;
        tahan = 0;
        el.setPointerCapture(e.pointerId);
        el.style.cursor = "grabbing";
      };
      const geser = (e: PointerEvent) => {
        if (!pegang || e.pointerId !== pegang.id) return;
        const t = performance.now();
        const dt = Math.max(t - pegang.t, 1) / (1000 / 60);
        // Radius bola 0,4 x lebar kanvas, jadi titik di permukaan menempel di kursor.
        const r = lebar * 0.4;
        const dPhi = (e.clientX - pegang.x) / r;
        const dTheta = pegang.sentuh ? 0 : (e.clientY - pegang.y) / r;
        phi += dPhi;
        theta += dTheta;
        const batas = (v: number) => Math.max(-0.35, Math.min(0.35, v));
        vPhi = vPhi * 0.4 + batas(dPhi / dt) * 0.6;
        vTheta = vTheta * 0.4 + batas(dTheta / dt) * 0.6;
        Object.assign(pegang, { x: e.clientX, y: e.clientY, t });
      };
      const lepas = (e: PointerEvent) => {
        if (!pegang || e.pointerId !== pegang.id) return;
        // Berhenti dulu sebelum dilepas berarti tidak ingin dilempar.
        if (diam || performance.now() - pegang.t > 90) vPhi = vTheta = 0;
        pegang = null;
        el.style.cursor = "grab";
      };
      const tombol = (e: KeyboardEvent) => {
        const arah = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.04], ArrowDown: [0, 0.04] }[e.key];
        if (!arah) return;
        e.preventDefault();
        sasaran = null;
        if (diam) {
          phi += arah[0] * 3;
          theta += arah[1] * 3;
        } else {
          vPhi = arah[0];
          vTheta = arah[1];
        }
      };
      el.addEventListener("pointerdown", tekan);
      el.addEventListener("pointermove", geser);
      el.addEventListener("pointerup", lepas);
      el.addEventListener("pointercancel", lepas);
      el.addEventListener("keydown", tombol);
      const ro = new ResizeObserver(() => { lebar = el.offsetWidth; });
      ro.observe(el);
      const io = new IntersectionObserver(([x]) => globe.toggle(x.isIntersecting));
      io.observe(el);

      return () => {
        globe.destroy();
        ro.disconnect();
        io.disconnect();
        el.removeEventListener("pointerdown", tekan);
        el.removeEventListener("pointermove", geser);
        el.removeEventListener("pointerup", lepas);
        el.removeEventListener("pointercancel", lepas);
        el.removeEventListener("keydown", tombol);
      };
    });
  }, []);

  return (
    <div>
      <canvas
        ref={kanvas}
        tabIndex={0}
        role="img"
        aria-label="Globe dengan titik di Kepahiang dan tiga pelabuhan Eropa. Seret atau tekan tombol panah untuk memutar."
        className="mx-auto block aspect-square w-full max-w-150 cursor-grab touch-pan-y rounded-full opacity-0 transition-opacity duration-700 select-none focus-visible:outline-3 focus-visible:outline-amber-telara"
      />
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {(Object.keys(TUJUAN) as (keyof typeof TUJUAN)[]).map((n) => (
          <button key={n} type="button" onClick={() => terbang.current(n)} className="tombol min-h-11 border-2 border-krim/50 py-2 hover:bg-krim/10">
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
