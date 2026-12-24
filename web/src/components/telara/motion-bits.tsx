"use client";

import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import SplitText, { type SplitTextEffect } from "@/components/SplitText";
import { saatDekat } from "@/lib/saat-dekat";

/** Judul yang hurufnya bangkit satu per satu saat terlihat. */
export function Judul({ children, tag: Tag = "h2", effect = "flip", className = "judul" }: { children: string; tag?: "h1" | "h2"; effect?: SplitTextEffect; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  // Memecah huruf itu berat, jadi judul di bawah layar menunggu sampai hampir terlihat.
  const [dekat, setDekat] = useState(Tag === "h1");
  useEffect(() => {
    if (ref.current) return saatDekat(ref.current, () => setDekat(true));
  }, []);
  if (!dekat) return <Tag ref={ref} className={className}>{children}</Tag>;
  return (
    <SplitText tag={Tag} text={children} effect={effect} splitType="words, chars" textAlign="left" delay={16} duration={0.7} threshold={0.15} rootMargin="0px" className={className} />
  );
}

/** Batang grafik yang tumbuh dari nol. Lebar akhirnya tetap dari data. */
export function Batang({ persen, className }: { persen: number; className: string }) {
  // Yang diamati pembungkusnya: batang selebar nol tidak pernah dianggap terlihat.
  const ref = useRef<HTMLDivElement>(null);
  const terlihat = useInView(ref, { once: true, margin: "-40px" });
  const diam = useReducedMotion();
  return (
    <div ref={ref} className="h-full" style={{ width: `${persen}%` }}>
      <motion.div
        className={`h-full origin-left rounded-r ${className}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: terlihat ? 1 : 0 }}
        transition={diam ? { duration: 0 } : { duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

export function GarisGulir() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  return <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-amber-telara" style={{ scaleX }} />;
}
