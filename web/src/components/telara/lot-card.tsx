"use client";

import { Check } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";
import ScrambleIn from "@/components/fancy/text/scramble-in";
import { angka } from "@/lib/bisnis";
import { contohLot as lot, titik } from "@/lib/lot";
import { LotQR } from "./lot-qr";

const isi = [
  { label: "Kebun", nilai: `${lot.kebun.length} titik, mulai ${titik(lot.kebun[0].lat)}, ${titik(lot.kebun[0].lon)}` },
  { label: "Lot", nilai: `${lot.berat} kg dalam ${lot.karung} karung berkode` },
  { label: "Mutu", nilai: `Skor ${angka(lot.skor, 2)}, kadar air ${angka(lot.kadarAir, 1)}%` },
  { label: "Hutan", nilai: "Tidak ada tanda pembukaan hutan" },
  { label: "Sampel", nilai: "Disetujui pembeli, lot siap kirim" },
];

/** Paspor lot yang terisi satu baris untuk setiap Key Activity yang selesai. */
export function LotCard({ langkah }: { langkah: number }) {
  return (
    <div className="relative w-full max-w-md rounded-2xl bg-card p-6 text-card-foreground shadow-[0_30px_60px_-20px_rgb(59_35_20/0.7)] sm:p-7">
      {langkah >= isi.length && <BorderBeam size={140} duration={5} borderWidth={5} colorFrom="#E39A4D" colorTo="#B5581C" />}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-heading text-2xl font-bold">Paspor lot</p>
          <p className="mt-1 min-h-6 text-sm font-semibold break-words text-tembaga">
            {langkah >= 2 ? (
              <ScrambleIn text={lot.kode} scrambleSpeed={28} characters="ABCDEFGHKLMNPRSTUV0123456789" />
            ) : (
              "Belum ada kode"
            )}
          </p>
        </div>
        <span className="shrink-0 -rotate-6 rounded-md border-2 border-tembaga px-2 py-0.5 text-sm font-bold text-tembaga">
          Contoh
        </span>
      </div>
      <dl className="mt-5">
        {isi.map((b, i) => {
          const ada = langkah > i;
          return (
            <div key={b.label} className={`${ada ? "baris-masuk" : ""} grid grid-cols-[1.5rem_4rem_1fr] items-start gap-x-2 border-t border-border py-2.5 text-sm`}>
              <dt className="contents">
                <span
                  className={`mt-0.5 flex size-4.5 items-center justify-center rounded-[5px] transition-colors duration-500 ${ada ? "cap-masuk bg-tembaga text-white" : "bg-secondary"}`}
                >
                  {ada && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
                </span>
                <span className="font-semibold">{b.label}</span>
              </dt>
              <dd className={`min-h-10 transition-opacity duration-500 ${ada ? "" : "text-muted-foreground"}`}>
                {ada ? b.nilai : "Menunggu bukti"}
              </dd>
            </div>
          );
        })}
      </dl>
      <div className="mt-3 flex items-center gap-4 border-t border-border pt-5">
        <div data-qr key={langkah} className="qr-terima shrink-0"><LotQR slug={lot.slug} selesai={langkah / isi.length} className="size-28" /></div>
        <p className="text-sm">
          {langkah >= isi.length
            ? "Lengkap. Pindai untuk membuka paspornya."
            : `${langkah} dari ${isi.length} bukti terkumpul. QR terbuka setelah semuanya lengkap.`}
        </p>
      </div>
    </div>
  );
}
