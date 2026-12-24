"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useId, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

/** Simbol Telara versi hidup: kepala muncul dari cangkir, matanya mengikuti kursor. */
export function CatCup({ className }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const mata = useRef<SVGGElement>(null);
  const tenggelam = useRef<SVGGElement>(null);
  const sembunyi = useRef<SVGGElement>(null);
  const klip = useId();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ikuti = (e: PointerEvent) => {
      if (!svg.current || !mata.current) return;
      const b = svg.current.getBoundingClientRect();
      const dx = e.clientX - (b.left + b.width / 2);
      const dy = e.clientY - (b.top + b.height * 0.33);
      const j = Math.hypot(dx, dy) || 1;
      const k = Math.min(j / 60, 7);
      mata.current.style.transform = `translate(${(dx / j) * k}px, ${(dy / j) * k * 0.8}px)`;
    };
    addEventListener("pointermove", ikuti, { passive: true });
    // Saat halaman digulir, kucingnya pelan-pelan masuk ke cangkir.
    const gulir = gsap.to(tenggelam.current, { y: 112, ease: "none", scrollTrigger: { start: 40, end: () => innerHeight * 0.75, scrub: 0.4 } });
    return () => {
      removeEventListener("pointermove", ikuti);
      gulir.scrollTrigger?.kill();
      gulir.kill();
    };
  }, []);

  const kaget = () => {
    if (gsap.isTweening(sembunyi.current)) return;
    gsap.timeline()
      .to(sembunyi.current, { y: 112, duration: 0.16, ease: "power2.in" })
      .to(sembunyi.current, { y: 0, duration: 0.75, ease: "back.out(2.4)" }, 0.65);
  };

  return (
    <svg onPointerDown={kaget} ref={svg} viewBox="51 30 205 212" className={className} aria-hidden="true">
      <clipPath id={klip}>
        <rect x="40" y="0" width="230" height="136" />
      </clipPath>
      <g clipPath={`url(#${klip})`}>
        <g ref={tenggelam}><g ref={sembunyi}><g className="kucing-kepala">
          <path
            fill="#F4E9D8"
            d="M193.5 122H62.5C64.1 111 68.7 100.8 75.5 92.4L84.9 39.9Q85.5 37 86.8 36.5Q88.2 36.1 90.4 38.1L119.6 65.9Q120.9 67.1 121.4 68.3C123.6 68.1 125.8 68 128 68C130.2 68 132.4 68.1 134.6 68.3Q135.1 67.1 136.4 65.9L165.6 38.1Q167.8 36.1 169.2 36.5Q170.5 37 171.1 39.9L180.5 92.4C187.3 100.8 191.9 111 193.5 122Z"
          />
          <g ref={mata} fill="#3B2314" style={{ transition: "transform 120ms ease-out" }}>
            <circle className="kucing-mata" cx="102" cy="100" r="9" />
            <circle className="kucing-mata" cx="154" cy="100" r="9" />
          </g>
        </g></g></g>
      </g>
      <path
        fill="#E39A4D"
        d="M58 157.5Q56 149.8 59 145.9Q62 142 70 142H186Q194 142 197 145.9Q199.9 149.6 198.2 157.1C203.3 153.8 209.5 152 216 152C234.8 152 250 167.2 250 186C250 204.8 234.8 220 216 220C203.4 220 192.3 213.1 186.5 202.9L182 220.5Q178 236 162 236H94Q78 236 74 220.5ZM233 186C233 176.6 225.4 169 216 169C206.6 169 199 176.6 199 186C199 195.4 206.6 203 216 203C225.4 203 233 195.4 233 186ZM98 178V190Q98 196 104 196H116Q122 196 122 190V178Q122 172 116 172H104Q98 172 98 178ZM134 178V190Q134 196 140 196H152Q158 196 158 190V178Q158 172 152 172H140Q134 172 134 178ZM116 210V222Q116 228 122 228H134Q140 228 140 222V210Q140 204 134 204H122Q116 204 116 210Z"
      />
    </svg>
  );
}
