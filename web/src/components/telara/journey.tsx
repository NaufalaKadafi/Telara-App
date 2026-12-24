"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef, useState } from "react";
import { kegiatan } from "@/lib/kegiatan";
import { KartuMiring } from "./kartu-miring";
import { LotCard } from "./lot-card";
import { Judul } from "./motion-bits";
import { adegan } from "./scenes";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Bukti pecah menjadi kotak-kotak QR dan terbang masuk ke paspor. */
function terbangkan(asal: Element | null, tujuan: Element | null) {
  if (!asal || !tujuan || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = asal.getBoundingClientRect();
  const b = tujuan.getBoundingClientRect();
  if (!b.width || a.bottom < 0 || a.top > innerHeight) return;
  for (let i = 0; i < 22; i++) {
    const kotak = document.createElement("span");
    kotak.ariaHidden = "true";
    const sisi = 8 + (i % 3) * 5;
    kotak.style.cssText = `position:fixed;z-index:35;left:0;top:0;width:${sisi}px;height:${sisi}px;border-radius:3px;pointer-events:none;background:${i % 3 ? "#3B2314" : "#E39A4D"}`;
    document.body.append(kotak);
    const awal = { x: a.left + Math.random() * a.width, y: a.top + Math.random() * a.height };
    gsap.timeline({ delay: i * 0.018, onComplete: () => kotak.remove() })
      .set(kotak, awal)
      .to(kotak, { x: b.left + Math.random() * (b.width - sisi), duration: 0.85, ease: "power2.in" }, 0)
      .to(kotak, { y: awal.y - 60 - Math.random() * 90, duration: 0.35, ease: "power2.out" }, 0)
      .to(kotak, { y: b.top + Math.random() * (b.height - sisi), duration: 0.5, ease: "power2.in" }, 0.35)
      .to(kotak, { rotation: 180, duration: 0.85 }, 0)
      .to(kotak, { scale: 0, duration: 0.15 }, 0.85);
  }
}

export function Journey() {
  const [selesai, setSelesai] = useState(0);
  const akar = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>("[data-langkah]", akar.current).forEach((li, i) => {
      const bukti = li.querySelector("[data-bukti]");
      ScrollTrigger.create({
        trigger: bukti,
        start: "top 90%",
        onEnter: (st) => {
          setSelesai(i + 1);
          if (Math.abs(st.getVelocity()) < 6000) terbangkan(bukti, akar.current?.querySelector("[data-paspor] [data-qr]") ?? null);
        },
        onLeaveBack: () => setSelesai(i),
      });
    });
  }, { scope: akar });

  return (
    <section ref={akar} id="perjalanan" className="bg-tembaga text-white">
      <div className="wadah pt-20 pb-20 md:pt-28">
        <Judul className="judul max-w-4xl">Lima pekerjaan sebelum kopi sampai ke roastery</Judul>
        <p className="mt-5 max-w-2xl text-lg">
          Inilah inti kerja Telara. Setiap pekerjaan meninggalkan satu bukti, dan semua bukti itu berkumpul di satu
          paspor.
        </p>
        <div className="mt-10 grid gap-x-16 lg:grid-cols-[1.2fr_1fr]">
          <ol>
            {kegiatan.map((k, i) => {
              const Adegan = adegan[i];
              return (
                <li key={k.judul} data-langkah={i + 1} className="flex flex-col justify-center py-12 lg:min-h-[calc(100svh-4rem)]">
                  <Adegan />
                  <div className="flex items-baseline gap-5">
                    <span aria-hidden className="font-heading text-5xl font-bold text-krim md:text-6xl">{i + 1}</span>
                    <h3 className="font-heading text-2xl leading-tight font-bold md:text-3xl">{k.judul}</h3>
                  </div>
                  <p className="mt-4 max-w-xl text-lg">{k.isi}</p>
                  <p data-bukti className="mt-5 w-fit rounded-lg bg-sangrai px-4 py-2.5 text-krim">
                    Masuk ke paspor: <strong>{k.bukti}</strong>
                  </p>
                </li>
              );
            })}
          </ol>
          <div className="hidden lg:block" data-paspor>
            <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center">
              <KartuMiring>
                <LotCard langkah={selesai} />
              </KartuMiring>
            </div>
          </div>
          <div className="flex justify-center pt-4 lg:hidden">
            <LotCard langkah={5} />
          </div>
        </div>
        <Link href="/paspor/contoh-01" className="tombol mt-10 bg-krim text-sangrai">
          Buka contoh paspor lengkap
        </Link>
      </div>
    </section>
  );
}
