"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

/** Kartu yang condong mengikuti kursor. */
export function KartuMiring({ children }: { children: ReactNode }) {
  const diam = useReducedMotion();
  const pegas = { stiffness: 160, damping: 16 };
  const rotateX = useSpring(useMotionValue(0), pegas);
  const rotateY = useSpring(useMotionValue(0), pegas);
  const gerak = (e: PointerEvent<HTMLDivElement>) => {
    if (diam || e.pointerType === "touch") return;
    const b = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - b.left) / b.width - 0.5) * 18);
    rotateX.set((0.5 - (e.clientY - b.top) / b.height) * 14);
  };
  const lepas = () => {
    rotateX.set(0);
    rotateY.set(0);
  };
  return (
    <div className="flex w-full justify-center perspective-[1000px]" onPointerMove={gerak} onPointerLeave={lepas}>
      <motion.div className="flex w-full justify-center" style={{ rotateX, rotateY }}>{children}</motion.div>
    </div>
  );
}
