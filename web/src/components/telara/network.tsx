"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useInView } from "motion/react";
import Image from "next/image";
import {
  ArrowDownLeft, ArrowUpRight, Award, BadgeCheck, Banknote, Bean, Cherry, ClipboardCheck, Coffee, Cog, FileJson,
  NotebookPen, Package, Pause, Play, QrCode, Search, Ship, Sprout, Stamp, type LucideIcon,
} from "lucide-react";
import { useRef, useState, type RefObject } from "react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import { aset } from "@/lib/site";

gsap.registerPlugin(useGSAP);

type Aliran = { teks: string; ikon: LucideIcon };
type Mitra = { nama: string; peran: string; ikon: LucideIcon; masuk: Aliran; kembali: Aliran };

// Tiga pertama di sisi kiri, tiga berikutnya di sisi kanan.
const mitra: Mitra[] = [
  {
    nama: "Petani dan koperasi", ikon: Sprout,
    peran: "Memasok robusta petik merah. Targetnya 17 petani di tahun pertama.",
    masuk: { teks: "Robusta petik merah dan titik kebunnya", ikon: Cherry },
    kembali: { teks: "Pembayaran, dan nama petani tercatat di paspor", ikon: Banknote },
  },
  {
    nama: "Pemegang sertifikat IG", ikon: BadgeCheck,
    peran: "Mengesahkan siapa yang boleh memakai nama Kopi Robusta Kepahiang.",
    masuk: { teks: "Hak pakai nama Indikasi Geografis", ikon: Stamp },
    kembali: { teks: "Nama IG dipakai di kemasan hanya setelah haknya sah", ikon: ClipboardCheck },
  },
  {
    nama: "Penyedia hulling", ikon: Cog,
    peran: "Mengolah dan menyortir, sehingga Telara tidak perlu membangun pabrik di awal.",
    masuk: { teks: "Green bean bersih, sekitar 85% lolos sortasi", ikon: Bean },
    kembali: { teks: "Bayaran per kilogram", ikon: Banknote },
  },
  {
    nama: "Q-Grader", ikon: Search,
    peran: "Menguji mutu setiap lot secara independen.",
    masuk: { teks: "Skor cupping per lot, dengan target 80 ke atas", ikon: Award },
    kembali: { teks: "Sampel lot dan bayaran per lot", ikon: Package },
  },
  {
    nama: "Forwarder dan eksportir", ikon: Ship,
    peran: "Menggabungkan muatan dan mengurus pelabuhan saat ekspor dimulai.",
    masuk: { teks: "Logistik pelabuhan dan dokumen ekspor", ikon: Ship },
    kembali: { teks: "Lot berkode dan berkas GeoJSON/CSV", ikon: FileJson },
  },
  {
    nama: "Roastery", ikon: Coffee,
    peran: "Membeli lot kecil dan menguji profil rasanya.",
    masuk: { teks: "Pesanan 100–1.000 kg dan masukan rasa", ikon: NotebookPen },
    kembali: { teks: "Lot sesuai sampel, laporan mutu, dan paspor QR", ikon: QrCode },
  },
];

function Simpul({ i, r, aktif, sudah, pilih }: { i: number; r: RefObject<HTMLSpanElement | null>; aktif: boolean; sudah: boolean; pilih: (i: number) => void }) {
  const m = mitra[i];
  return (
    <li>
      <button
        type="button"
        aria-pressed={aktif}
        onClick={() => pilih(i)}
        className={`group flex w-full flex-col items-center gap-3 rounded-2xl text-center focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-tembaga lg:gap-6 ${i < 3 ? "lg:flex-row-reverse lg:text-right" : "lg:flex-row lg:text-left"}`}
      >
        <span
          ref={r}
          data-mitra={i}
          className={`relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl transition-[scale,background-color,rotate] duration-500 ease-[cubic-bezier(0.34,1.6,0.64,1)] group-hover:scale-110 md:size-20 md:rounded-3xl ${aktif ? "scale-120 -rotate-6 bg-tembaga text-white" : sudah ? "bg-sangrai text-amber-telara" : "bg-sangrai text-krim"}`}
        >
          {aktif && <span aria-hidden className="absolute inset-0 animate-ping rounded-[inherit] bg-tembaga/40 [animation-duration:1.8s]" />}
          <m.ikon className="relative size-6 md:size-9" aria-hidden />
        </span>
        <span className={`z-10 max-w-52 bg-secondary px-1 leading-tight font-bold transition-colors duration-300 md:text-xl ${aktif ? "text-[#9A4412]" : ""}`}>{m.nama}</span>
      </button>
    </li>
  );
}

const R = 47;
const RUAS = (Math.PI * 2 * R) / 6;

export function Network() {
  const panggung = useRef<HTMLDivElement>(null);
  const pusat = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLSpanElement>(null);
  const b = useRef<HTMLSpanElement>(null);
  const c = useRef<HTMLSpanElement>(null);
  const d = useRef<HTMLSpanElement>(null);
  const e = useRef<HTMLSpanElement>(null);
  const f = useRef<HTMLSpanElement>(null);
  const [aktif, setAktif] = useState(0);
  const [putar, setPutar] = useState(true);
  const terlihat = useInView(panggung, { amount: 0.4 });
  const m = mitra[aktif];

  useGSAP(
    () => {
      const wadah = panggung.current;
      if (!wadah || !terlihat || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Titik pada garis yang sama dengan AnimatedBeam: kurva kuadrat dari simpul awal ke akhir.
      const letak = (el: Element) => {
        const k = wadah.getBoundingClientRect();
        const s = el.getBoundingClientRect();
        return { x: s.left - k.left + s.width / 2, y: s.top - k.top + s.height / 2 };
      };
      const simpul = wadah.querySelector(`[data-mitra="${aktif}"]`)!;
      const kiri = aktif < 3;
      const jalur = (el: Element, t: number) => {
        const p = letak(simpul), q = letak(pusat.current!);
        const [s, z] = kiri ? [p, q] : [q, p];
        const u = kiri ? t : 1 - t;
        const x = (1 - u) ** 2 * s.x + 2 * (1 - u) * u * ((s.x + z.x) / 2) + u * u * z.x;
        const y = (1 - u) ** 2 * s.y + 2 * (1 - u) * u * s.y + u * u * z.y;
        gsap.set(el, { x, y, xPercent: -50, yPercent: -50, scale: Math.min(1, Math.sin(Math.PI * t) * 2.2), opacity: t > 0 && t < 1 ? 1 : 0 });
      };

      const tl = gsap.timeline({
        onComplete: () => {
          if (putar) setAktif((n) => (n + 1) % 6);
        },
      });
      const alirkan = (kelas: string, balik: boolean, mulai: number) =>
        gsap.utils.toArray<Element>(kelas, wadah).forEach((el, i) => {
          const o = { t: 0 };
          tl.to(o, { t: 1, duration: 1.25, ease: "power1.inOut", onUpdate: () => jalur(el, balik ? 1 - o.t : o.t) }, mulai + i * 0.24);
        });
      alirkan(".token-masuk", false, 0.35);
      tl.to(pusat.current, { scale: 1.12, rotation: 4, duration: 0.18, yoyo: true, repeat: 3, ease: "power1.inOut" }, 1.55);
      alirkan(".token-kembali", true, 2.4);
      tl.to(simpul, { y: -10, duration: 0.2, yoyo: true, repeat: 1 }, 3.6);
      tl.to({}, { duration: 1.2 });
    },
    { scope: panggung, dependencies: [aktif, terlihat, putar], revertOnUpdate: true },
  );

  const pilih = (i: number) => {
    setPutar(false);
    setAktif(i);
  };
  const garis = (i: number) => ({
    pathColor: aktif === i ? "#B5581C" : "#8A6A52",
    pathOpacity: aktif === i ? 0.95 : 0.35,
    pathWidth: aktif === i ? 5 : 3,
    gradientStartColor: "#E39A4D",
    gradientStopColor: "#B5581C",
    duration: 4,
  });
  const simpul = (i: number, r: RefObject<HTMLSpanElement | null>) => <Simpul i={i} r={r} aktif={aktif === i} sudah={i < aktif} pilih={pilih} />;

  return (
    <div className="mt-12">
      <div ref={panggung} className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 md:gap-x-16 lg:gap-x-28">
        <ul className="space-y-9 md:space-y-14">{simpul(0, a)}{simpul(1, b)}{simpul(2, c)}</ul>
        <div ref={pusat} className="relative z-20 flex size-24 items-center justify-center rounded-full bg-krim md:size-52">
          <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 -rotate-90">
            {mitra.map((x, i) => (
              <circle
                key={x.nama}
                cx="50" cy="50" r={R} fill="none" strokeWidth="5"
                stroke={i <= aktif ? (i === aktif ? "#E39A4D" : "#B5581C") : "#CDB794"}
                strokeDasharray={`${RUAS - 3} ${Math.PI * 2 * R - RUAS + 3}`}
                strokeDashoffset={-i * RUAS}
                className="transition-[stroke] duration-500"
              />
            ))}
          </svg>
          <Image src={aset("/brand/telara-simbol-warna.svg")} alt="Telara" width={110} height={114} unoptimized className="w-[54%]" />
        </div>
        <ul className="space-y-9 md:space-y-14">{simpul(3, d)}{simpul(4, e)}{simpul(5, f)}</ul>

        <AnimatedBeam containerRef={panggung} fromRef={a} toRef={pusat} {...garis(0)} />
        <AnimatedBeam containerRef={panggung} fromRef={b} toRef={pusat} {...garis(1)} />
        <AnimatedBeam containerRef={panggung} fromRef={c} toRef={pusat} {...garis(2)} />
        <AnimatedBeam containerRef={panggung} fromRef={pusat} toRef={d} {...garis(3)} />
        <AnimatedBeam containerRef={panggung} fromRef={pusat} toRef={e} {...garis(4)} />
        <AnimatedBeam containerRef={panggung} fromRef={pusat} toRef={f} {...garis(5)} />

        <div aria-hidden className="pointer-events-none absolute inset-0 z-15">
          {[0, 1, 2].map((n) => (
            <span key={`m${n}`} className="token-masuk absolute top-0 left-0 flex size-8 items-center justify-center rounded-lg bg-amber-telara text-sangrai opacity-0 md:size-11 md:rounded-xl">
              <m.masuk.ikon className="size-5 md:size-6" />
            </span>
          ))}
          {[0, 1, 2].map((n) => (
            <span key={`k${n}`} className="token-kembali absolute top-0 left-0 flex size-8 items-center justify-center rounded-lg bg-sangrai text-krim opacity-0 md:size-11 md:rounded-xl">
              <m.kembali.ikon className="size-5 md:size-6" />
            </span>
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-3xl bg-sangrai p-6 text-krim md:p-9">
        <BlurFade key={aktif} offset={24} direction="up" duration={0.45} className="grid min-h-72 content-start gap-6 md:min-h-36 md:grid-cols-[1.2fr_1fr_1fr] md:gap-10">
          <div>
            <h3 className="font-heading text-2xl font-bold md:text-3xl">{m.nama}</h3>
            <p className="mt-2 text-lg text-krim/90">{m.peran}</p>
          </div>
          <div>
            <p className="flex items-center gap-2 font-semibold text-amber-telara"><ArrowDownLeft className="size-5" aria-hidden /> Diterima Telara</p>
            <p className="mt-1.5 text-lg">{m.masuk.teks}</p>
          </div>
          <div>
            <p className="flex items-center gap-2 font-semibold text-amber-telara"><ArrowUpRight className="size-5" aria-hidden /> Diberikan Telara</p>
            <p className="mt-1.5 text-lg">{m.kembali.teks}</p>
          </div>
        </BlurFade>
        <div className="mt-6 flex items-center gap-4 border-t border-krim/25 pt-5 motion-reduce:hidden">
          <button type="button" onClick={() => setPutar((v) => !v)} className="tombol min-h-11 border-2 border-krim/50 py-2">
            {putar ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            {putar ? "Jeda" : "Putar otomatis"}
          </button>
          <p className="text-krim/80">Klik salah satu pihak untuk melihat perannya.</p>
        </div>
      </div>
    </div>
  );
}
