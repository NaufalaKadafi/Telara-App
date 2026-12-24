"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/** Garis waktu yang terisi mengikuti gulir, dengan satu modul QR di ujungnya. */
export function JalurGulir({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const isi = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const top = useTransform(isi, (v) => `${Math.min(1, Math.max(0, v)) * 100}%`);
  const rotate = useTransform(isi, [0, 1], [0, 360]);
  return (
    <div ref={ref} className="relative pl-10 md:pl-16">
      <div aria-hidden className="absolute top-2 bottom-2 left-2 w-1 rounded bg-border md:left-4">
        <motion.div className="size-full origin-top rounded bg-tembaga" style={{ scaleY: isi }} />
        <motion.div className="absolute left-1/2 size-5 -translate-1/2 rounded-md bg-amber-telara ring-4 ring-background" style={{ top, rotate }} />
      </div>
      {children}
    </div>
  );
}
