"use client";

import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity";

const kata = ["Petik merah", "Beri kode karung", "Cicipi", "Cek hutan", "Kirim sampel"];

function Baris() {
  return kata.map((k) => (
    <span key={k} className="flex items-center font-heading text-lg leading-tight font-bold md:text-2xl">
      <span className="px-3.5 md:px-5">{k}</span>
      <span className="size-2 rounded-[2px] bg-tembaga md:size-3 md:rounded-[3px]" />
    </span>
  ));
}

/** Lima kegiatan sebagai pita berjalan dengan laju tetap, tidak terpengaruh gulir. */
export function ActivityStrip() {
  return (
    <div aria-hidden className="relative z-10 overflow-hidden bg-amber-telara py-2.5 text-sangrai md:py-4">
      <ScrollVelocityContainer className="space-y-1">
        <ScrollVelocityRow scrollReactivity={false} baseVelocity={6} direction={1}><Baris /></ScrollVelocityRow>
        <ScrollVelocityRow scrollReactivity={false} baseVelocity={6} direction={-1}><Baris /></ScrollVelocityRow>
      </ScrollVelocityContainer>
    </div>
  );
}
