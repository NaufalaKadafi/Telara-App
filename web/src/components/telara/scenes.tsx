"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { angka } from "@/lib/bisnis";
import { contohLot, titik } from "@/lib/lot";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const K = "#F6EEDF", A = "#E39A4D", T = "#B5581C", S = "#3B2314", M = "#D8432B", H = "#7FA05A", TUA = "#24140B";
const dx = (_: number, t: Element) => Number(t.getAttribute("data-dx"));
const dy = (_: number, t: Element) => Number(t.getAttribute("data-dy"));

type Q = (s: string) => Element[];

/**
 * Bingkai adegan. SVG digambar dalam keadaan akhir, lalu GSAP memundurkannya
 * dan memutarnya maju mengikuti gulir. Tanpa animasi, yang tampil keadaan akhir.
 */
function Adegan({ label, main, children }: { label: string; main: (tl: gsap.core.Timeline, q: Q) => void; children: ReactNode }) {
  const svg = useRef<SVGSVGElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out", duration: 1 },
        scrollTrigger: { trigger: svg.current, start: "top 82%", end: "bottom 52%", scrub: 0.7 },
      });
      main(tl, gsap.utils.selector(svg));
    });
    return () => mm.revert();
  }, { scope: svg });
  return (
    <svg ref={svg} viewBox="0 0 560 280" role="img" aria-label={label} className="mb-7 block w-full max-w-xl overflow-hidden rounded-2xl bg-sangrai">
      {children}
    </svg>
  );
}

function Biji({ x, y, warna, putar = 0, className, dx: a, dy: b }: { x: number; y: number; warna: string; putar?: number; className?: string; dx?: number; dy?: number }) {
  return (
    <g className={className} data-dx={a} data-dy={b}>
      <g transform={`translate(${x} ${y}) rotate(${putar})`}>
        <ellipse rx="11" ry="8" fill={warna} />
        <path d="M-8 1C-3-4 3 4 8-1" fill="none" stroke={TUA} strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
      </g>
    </g>
  );
}

const Centang = ({ x, y, className }: { x: number; y: number; className: string }) => (
  <g className={className}>
    <circle cx={x} cy={y} r="22" fill={H} />
    <path d={`M${x - 10} ${y}l7 8 13-15`} fill="none" stroke={TUA} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const ceri = [
  { x: 62, y: 92, merah: true }, { x: 104, y: 100, merah: false }, { x: 150, y: 88, merah: true }, { x: 188, y: 98, merah: true },
  { x: 232, y: 86, merah: false }, { x: 272, y: 94, merah: true }, { x: 316, y: 80, merah: true }, { x: 346, y: 88, merah: true },
];
const petik = ceri.filter((c) => c.merah);

export function AdeganPetik() {
  const k = contohLot.kebun[0];
  return (
    <Adegan
      label="Ceri kopi merah dipetik ke keranjang, lalu titik GPS kebun ditandai"
      main={(tl, q) => {
        tl.from(q(".daun"), { scale: 0.3, rotation: 25, transformOrigin: "0% 100%", stagger: 0.05, duration: 0.6 }, 0)
          .from(q(".ceri"), { x: dx, stagger: 0.14, duration: 0.9, ease: "power1.out" }, 0.3)
          .from(q(".ceri"), { y: dy, stagger: 0.14, duration: 0.9, ease: "bounce.out" }, 0.3)
          .from(q(".pin"), { y: -230, duration: 0.9, ease: "bounce.out" }, 1.4)
          .from(q(".riak"), { scale: 0, opacity: 0, transformOrigin: "50% 50%", stagger: 0.15, duration: 0.7 }, 1.9)
          .from(q(".koordinat"), { opacity: 0, y: 16, stagger: 0.15, duration: 0.5 }, 2.2);
      }}
    >
      <path d="M-5 62C90 40 180 84 380 34" fill="none" stroke="#8A6A52" strokeWidth="9" strokeLinecap="round" />
      {[[40, 54, -50], [88, 56, 30], [130, 62, -60], [175, 64, 35], [225, 60, -45], [262, 56, 28], [310, 48, -50], [350, 42, 20]].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path className="daun" d="M0 0C14-20 40-20 54 0 40 14 14 14 0 0Z" fill={H} />
        </g>
      ))}
      {ceri.filter((c) => !c.merah).map((c) => <circle key={c.x} cx={c.x} cy={c.y} r="12" fill="#A9BF6A" />)}
      {petik.map((c, i) => {
        const x = 130 + (i % 3) * 32 + (i > 2 ? 14 : 0), y = i > 2 ? 186 : 206;
        return <circle key={c.x} className="ceri" data-dx={c.x - x} data-dy={c.y - y} cx={x} cy={y} r="13" fill={M} />;
      })}
      <path d="M96 206H250L236 262Q234 268 226 268H120Q112 268 110 262Z" fill={A} />
      <path d="M102 226H245M106 244H240" stroke={T} strokeWidth="4" />
      <ellipse className="riak" cx="452" cy="176" rx="74" ry="20" fill="none" stroke={A} strokeWidth="2" opacity="0.5" />
      <ellipse className="riak" cx="452" cy="176" rx="44" ry="12" fill={T} />
      <path className="pin" d="M452 176C428 142 416 126 416 106A36 36 0 1 1 488 106C488 126 476 142 452 176ZM452 120A14 14 0 1 0 452 92 14 14 0 1 0 452 120Z" fill={K} />
      <text className="koordinat" x="452" y="226" textAnchor="middle" fill={K} fontSize="23" fontWeight="600">{titik(k.lat)}</text>
      <text className="koordinat" x="452" y="254" textAnchor="middle" fill={K} fontSize="23" fontWeight="600">{titik(k.lon)}</text>
    </Adegan>
  );
}

const warnaLot = [K, T, A];
export function AdeganPisah() {
  return (
    <Adegan
      label="Biji dari satu tumpukan masuk ke tiga karung terpisah, lalu setiap karung diberi label"
      main={(tl, q) => {
        tl.from(q(".karung"), { y: 170, stagger: 0.12, duration: 0.8, ease: "back.out(1.3)" }, 0)
          .from(q(".biji"), { x: dx, stagger: 0.05, duration: 0.8, ease: "power2.out" }, 0.6)
          .from(q(".biji"), { y: dy, stagger: 0.05, duration: 0.8, ease: "power3.in" }, 0.6)
          .to(q(".isi"), { scaleX: 1.05, scaleY: 0.97, transformOrigin: "50% 100%", stagger: 0.1, duration: 0.2, yoyo: true, repeat: 1 }, 1.9)
          .from(q(".label"), { scale: 0, rotation: -70, transformOrigin: "50% 0%", stagger: 0.2, duration: 0.7, ease: "back.out(2.2)" }, 2.2);
      }}
    >
      {Array.from({ length: 27 }, (_, i) => {
        const lot = (i * 7) % 3, x = 100 + lot * 180 + ((i % 5) - 2) * 9, y = 196;
        return <Biji key={i} className="biji" x={x} y={y} warna={warnaLot[lot]} putar={i * 41} dx={190 + (i % 9) * 22 - x} dy={24 + Math.floor(i / 9) * 21 - y} />;
      })}
      {contohLot.kebun.map((k, i) => (
        <g key={k.kode} transform={`translate(${100 + i * 180} 0)`}>
          <g className="karung">
            <g className="isi">
              <path d="M-62 150Q-50 138-40 148H40Q50 138 62 150 52 162 60 184 74 236 58 272H-58Q-74 236-60 184-52 162-62 150Z" fill="#CDB794" />
              <path d="M-54 164Q0 176 54 164" fill="none" stroke="#8A6A52" strokeWidth="4" strokeDasharray="7 5" />
            </g>
            <g className="label">
              <rect x="-44" y="184" width="88" height="62" rx="8" fill={warnaLot[i]} stroke={S} strokeWidth="3" />
              <text y="210" textAnchor="middle" fill={i === 1 ? "#fff" : S} fontSize="23" fontWeight="700">{k.kode}</text>
              <text y="235" textAnchor="middle" fill={i === 1 ? "#fff" : S} fontSize="21">{k.setoran} kg</text>
            </g>
          </g>
        </g>
      ))}
    </Adegan>
  );
}

const BUSUR = Math.PI * 78;
export function AdeganCicip() {
  return (
    <Adegan
      label={`Biji disortir di ayakan, lalu skor cupping naik ke ${angka(contohLot.skor, 2)}, melewati target 80`}
      main={(tl, q) => {
        const skor = { v: 0 };
        const teks = q(".skor")[0];
        tl.from(q(".lolos"), { x: -330, stagger: 0.09, duration: 1.1, ease: "none" }, 0)
          .from(q(".lolos"), { y: -86, rotation: -540, transformOrigin: "50% 50%", stagger: 0.09, duration: 1.1, ease: "power1.in" }, 0)
          .from(q(".gagal"), { x: -110, y: -150, stagger: 0.25, duration: 0.9, ease: "power2.in" }, 0.4)
          .to(q(".ayak"), { x: 7, duration: 0.09, repeat: 19, yoyo: true, ease: "none" }, 0)
          .fromTo(q(".busur"), { strokeDashoffset: BUSUR }, { strokeDashoffset: BUSUR * (1 - contohLot.skor / 100), duration: 1.3 }, 1.7)
          .to(skor, { v: contohLot.skor, duration: 1.3, onUpdate: () => { teks.textContent = angka(skor.v, 2); } }, 1.7)
          .from(q(".target"), { opacity: 0, duration: 0.4 }, 2.6);
      }}
    >
      <g className="ayak">
        <path d="M14 104L262 168" stroke={A} strokeWidth="8" strokeLinecap="round" />
        <path d="M22 118L256 178" stroke={A} strokeWidth="4" strokeDasharray="3 11" />
      </g>
      {Array.from({ length: 15 }, (_, i) => (
        <Biji key={i} className="lolos" x={250 + (i % 5) * 19 + (Math.floor(i / 5) % 2) * 8} y={244 - Math.floor(i / 5) * 15} warna={i % 3 ? A : K} putar={i * 53} />
      ))}
      <path d="M232 226V262H354V226" fill="none" stroke={K} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {[70, 108, 146].map((x) => <Biji key={x} className="gagal" x={x} y={250} warna="#8A6A52" putar={x} />)}
      <path d="M48 236V262H168V236" fill="none" stroke="#8A6A52" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M376 156A78 78 0 0 1 532 156" fill="none" stroke="#5A3C29" strokeWidth="18" strokeLinecap="round" />
      <path className="busur" d="M376 156A78 78 0 0 1 532 156" fill="none" stroke={A} strokeWidth="18" strokeDasharray={BUSUR} strokeDashoffset={BUSUR * (1 - contohLot.skor / 100)} />
      <g className="target" transform="rotate(144 454 156)"><path d="M364 156H390" stroke={K} strokeWidth="5" strokeLinecap="round" /></g>
      <text className="skor" x="454" y="156" textAnchor="middle" fill={K} fontSize="42" fontWeight="700" style={{ fontFamily: "var(--font-lora)" }}>{angka(contohLot.skor, 2)}</text>
      <text x="454" y="192" textAnchor="middle" fill={K} fontSize="22">target 80</text>
    </Adegan>
  );
}

export function AdeganHutan() {
  return (
    <Adegan
      label="Pindaian melewati pohon di sekitar kebun, lalu berkas GeoJSON dan CSV terbit"
      main={(tl, q) => {
        tl.from(q(".pindai"), { x: -372, duration: 2, ease: "none" }, 0)
          .from(q(".pohon"), { opacity: 0.18, scale: 0.55, transformOrigin: "50% 50%", duration: 0.3, stagger: { each: 2 / 60, from: "start" } }, 0)
          .from(q(".petak"), { strokeDashoffset: 480, duration: 1.4 }, 0.4)
          .to(q(".pindai"), { opacity: 0, duration: 0.2 }, 2)
          .from(q(".beres"), { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(2.5)" }, 2)
          .from(q(".berkas"), { x: 190, rotation: 24, transformOrigin: "50% 50%", stagger: 0.25, duration: 0.8, ease: "back.out(1.4)" }, 2.1);
      }}
    >
      {Array.from({ length: 60 }, (_, i) => {
        const kol = Math.floor(i / 5), bar = i % 5;
        return <circle key={i} className="pohon" cx={24 + kol * 31 + (bar % 2) * 9} cy={52 + bar * 47} r={11 + ((i * 7) % 6)} fill={i % 3 ? H : "#5E7F3F"} />;
      })}
      <path className="petak" d="M120 92L262 74 286 190 150 212Z" fill="#E39A4D44" stroke={A} strokeWidth="5" strokeDasharray="480" strokeLinejoin="round" />
      <g className="pindai">
        <rect x="318" y="0" width="70" height="280" fill={A} opacity="0.22" />
        <rect x="384" y="0" width="5" height="280" fill={A} />
      </g>
      <Centang className="beres" x={203} y={142} />
      {["GeoJSON", "CSV"].map((n, i) => (
        <g key={n} className="berkas">
          <path d={`M424 ${34 + i * 112}H516L540 ${58 + i * 112}V${132 + i * 112}H424Z`} fill={K} />
          <path d={`M516 ${34 + i * 112}V${58 + i * 112}H540Z`} fill="#CDB794" />
          <text x="482" y={102 + i * 112} textAnchor="middle" fill={S} fontSize="24" fontWeight="700">{n}</text>
        </g>
      ))}
    </Adegan>
  );
}

export function AdeganKirim() {
  return (
    <Adegan
      label="Kotak sampel terbang ke roastery, disetujui, lalu truk membawa lotnya"
      main={(tl, q) => {
        tl.from(q(".sampel"), { x: -386, duration: 1.3, ease: "none" }, 0)
          .from(q(".sampel"), { y: 96, duration: 0.65, ease: "power2.out" }, 0)
          .from(q(".sampel"), { rotation: -300, transformOrigin: "50% 50%", duration: 1.3, ease: "power1.out" }, 0)
          .from(q(".uap"), { opacity: 0, y: 22, stagger: 0.12, duration: 0.5 }, 1.2)
          .from(q(".setuju"), { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(2.6)" }, 1.5)
          .from(q(".truk"), { x: -420, duration: 1.5, ease: "power2.out" }, 1.8)
          .from(q(".roda"), { rotation: -900, transformOrigin: "50% 50%", duration: 1.5, ease: "power2.out" }, 1.8);
      }}
    >
      <path d="M0 252H560" stroke="#8A6A52" strokeWidth="5" strokeDasharray="22 14" />
      <path d="M30 150Q230-60 430 72" fill="none" stroke="#8A6A52" strokeWidth="3" strokeDasharray="2 11" strokeLinecap="round" />
      <g className="sampel">
        <rect x="386" y="40" width="76" height="58" rx="7" fill={A} />
        <path d="M386 60H462M424 40V60" stroke={T} strokeWidth="5" />
        <text x="424" y="87" textAnchor="middle" fill={S} fontSize="20" fontWeight="700">250 g</text>
      </g>
      {[448, 474, 500].map((x) => <path key={x} className="uap" d={`M${x} 150c-8-9 8-15 0-25`} fill="none" stroke={K} strokeWidth="4" strokeLinecap="round" />)}
      <path d="M426 164H516Q516 226 488 234H454Q426 226 426 164ZM516 174Q544 172 542 192 540 212 508 210" fill={K} stroke={K} strokeWidth="0" />
      <path d="M513 178Q534 176 532 192 530 203 508 203" fill={S} />
      <Centang className="setuju" x={520} y={128} />
      <g className="truk">
        <path d="M96 146H296V238H96Z" fill={T} />
        <path d="M304 172H352L382 206V238H304Z" fill={A} />
        <path d="M322 182H348L364 204H322Z" fill={S} />
        <text x="196" y="202" textAnchor="middle" fill="#fff" fontSize="30" fontWeight="700">Lot 300 kg</text>
        {[146, 252, 344].map((x) => (
          <g key={x} className="roda">
            <circle cx={x} cy="240" r="19" fill={TUA} stroke={K} strokeWidth="4" />
            <path d={`M${x - 9} 240H${x + 9}M${x} 231V249`} stroke={K} strokeWidth="3" />
          </g>
        ))}
      </g>
    </Adegan>
  );
}

export const adegan = [AdeganPetik, AdeganPisah, AdeganCicip, AdeganHutan, AdeganKirim];
