"use client";

import { QRCodeSVG } from "qrcode.react";
import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

const diam = () => () => {};
const SISI = 9;

/** QR asli menuju paspor. Kotaknya terbuka bertahap mengikuti `selesai` (0 sampai 1). */
export function LotQR({ slug, selesai = 1, pindai = false, className }: { slug: string; selesai?: number; pindai?: boolean; className?: string }) {
  const asal = useSyncExternalStore(diam, () => site.url || location.origin + site.base, () => site.url || "https://telara.example");
  return (
    <div className={`relative ${className ?? ""}`}>
      <QRCodeSVG
        value={`${asal}/paspor/${slug}/`}
        title="QR menuju contoh paspor lot"
        size={256}
        marginSize={2}
        bgColor="#FFFAF1"
        fgColor="#3B2314"
        className="block size-full rounded-lg"
      />
      {pindai && <div aria-hidden className="absolute inset-0 overflow-hidden rounded-lg"><div className="garis-pindai" /></div>}
      {selesai < 1 && (
        <div aria-hidden className="absolute inset-0 grid overflow-hidden rounded-lg" style={{ gridTemplateColumns: `repeat(${SISI}, 1fr)` }}>
          {Array.from({ length: SISI * SISI }, (_, i) => (
            <span
              key={i}
              className="bg-secondary transition-opacity duration-500"
              style={{ opacity: ((i * 47) % (SISI * SISI)) / (SISI * SISI) < selesai ? 0 : 1 }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
