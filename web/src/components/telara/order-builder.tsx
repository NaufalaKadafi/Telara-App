"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Slider } from "@/components/ui/slider";
import { angka, kebutuhanPasokan } from "@/lib/bisnis";
import { site } from "@/lib/site";

const kolom = "mt-1.5 block h-12 w-full rounded-lg border border-[#8A6A52] bg-background px-3.5 text-base focus-visible:outline-3 focus-visible:outline-tembaga";

export function OrderBuilder() {
  const [kg, setKg] = useState(300);
  const [nama, setNama] = useState("");
  const [kota, setKota] = useState("");
  const [status, setStatus] = useState("");
  const p = kebutuhanPasokan(kg);

  const pesan = `Halo Telara, saya ${nama.trim() || "(nama)"} dari ${kota.trim() || "(kota)"}. Saya ingin meminta sampel green bean Fine Robusta Kepahiang. Rencana pesanan: ${angka(kg)} kg.`;

  async function kirim(e: React.FormEvent) {
    e.preventDefault();
    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(pesan)}`, "_blank", "noopener");
      return;
    }
    try {
      await navigator.clipboard.writeText(pesan);
      setStatus("Pesan tersalin. Tempel di chat atau email ke tim Telara.");
    } catch {
      setStatus("Browser menolak menyalin. Pilih teks pesan di atas, lalu salin manual.");
    }
  }

  return (
    <form id="sampel" onSubmit={kirim} className="rounded-2xl bg-card p-6 sm:p-9">
      <h3 className="font-heading text-2xl font-bold md:text-3xl">Rencanakan pesananmu</h3>
      <div className="mt-6 flex items-baseline justify-between gap-4">
        <span id="label-kg">Kebutuhan green bean</span>
        <span className="font-heading text-4xl font-bold whitespace-nowrap">{angka(kg)} kg</span>
      </div>
      <Slider
        aria-labelledby="label-kg"
        min={100}
        max={1000}
        step={50}
        value={[kg]}
        onValueChange={(v) => setKg(Array.isArray(v) ? v[0] : (v as number))}
        className="mt-3 [&_[data-slot=slider-range]]:bg-tembaga [&_[data-slot=slider-thumb]]:size-7 [&_[data-slot=slider-thumb]]:border-4 [&_[data-slot=slider-thumb]]:border-tembaga [&_[data-slot=slider-track]]:h-2.5!"
      />
      <div aria-hidden className="mt-6 grid grid-cols-10 gap-1.5">
        {Array.from({ length: 20 }, (_, i) => {
          const isi = i < kg / 50;
          return (
            <motion.svg
              key={i}
              viewBox="0 0 40 44"
              initial={false}
              animate={{ scale: isi ? 1 : 0.72, y: isi ? 0 : 4, opacity: isi ? 1 : 0.28 }}
              transition={{ type: "spring", stiffness: 420, damping: 15, delay: (i % 5) * 0.025 }}
            >
              <path d="M5 4Q10 0 13 4H27Q30 0 35 4 32 9 34 15 40 32 34 43H6Q0 32 6 15 8 9 5 4Z" fill={isi ? "#B5581C" : "#8A6A52"} />
              <rect x="13" y="20" width="14" height="12" rx="2.5" fill="#F6EEDF" />
            </motion.svg>
          );
        })}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">Satu karung bergambar mewakili 50 kg.</p>
      <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-border py-5">
        {[
          { l: "biji sebelum sortasi", v: p.bahan, d: 0, s: "kg" },
          { l: "luas kebun", v: p.luas, d: 1, s: "ha" },
          { l: "petani", v: p.petani, d: 0, s: "" },
        ].map((x) => (
          <div key={x.l} className="flex flex-col-reverse justify-end">
            <dt className="text-sm text-muted-foreground">{x.l}</dt>
            <dd className="font-heading text-xl font-bold sm:text-2xl">
              <NumberTicker value={x.v} startValue={x.v} decimalPlaces={x.d} /> {x.s}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-muted-foreground">
        Perkiraan, dengan asumsi 85% biji lolos sortasi, 30% panen dibeli Telara, lahan 1,5 ha per petani, dan hasil
        776 kg/ha.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="font-medium">
          Nama atau roastery
          <input className={kolom} value={nama} onChange={(e) => setNama(e.target.value)} autoComplete="organization" required />
        </label>
        <label className="font-medium">
          Kota
          <input className={kolom} value={kota} onChange={(e) => setKota(e.target.value)} autoComplete="address-level2" required />
        </label>
      </div>
      <p className="mt-5 rounded-lg bg-secondary p-4">{pesan}</p>
      <button type="submit" className="tombol mt-5 w-full bg-sangrai text-krim">
        {site.whatsapp ? "Kirim lewat WhatsApp" : "Salin permintaan sampel"}
      </button>
      <p role="status" className="mt-3 min-h-6 text-sm">
        {status}
      </p>
    </form>
  );
}
