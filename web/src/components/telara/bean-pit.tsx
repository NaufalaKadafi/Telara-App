"use client";

import Matter from "matter-js";
import { useEffect, useRef, useState } from "react";
import { saatDekat } from "@/lib/saat-dekat";

const { Bodies, Body, Composite, Engine } = Matter;
const WARNA = ["#3B2314", "#B5581C", "#E39A4D"];
const GARIS = ["#8A6A52", "#F0B27A", "#8A4A12"];
const LANGKAH = 1000 / 60;

type Biji = { body: Matter.Body; lot: number; tujuan: { x: number; y: number } | null };

/** Tumpukan biji berfisika. "Pisahkan" mengangkat setiap biji ke lot kebunnya sendiri. */
export function BeanPit() {
  const kanvas = useRef<HTMLCanvasElement>(null);
  const atur = useRef<(pisah: boolean) => void>(() => {});
  const [terpisah, setTerpisah] = useState(false);

  useEffect(() => {
    const el = kanvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    return saatDekat(el, () => {
      const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let L = 0, T = 0, r = 0, raf = 0, dulu = 0, sisa = 0;
      let terlihat = false, sudahOtomatis = false;
      let sekat: Matter.Body[] = [];
      let biji: Biji[] = [];
      let status = false;
      let jatuh = 0;
      const waktu: ReturnType<typeof setTimeout>[] = [];
      const penunjuk = { x: -999, y: -999, vx: 0, vy: 0 };
      const mesin = Engine.create();

      const susun = () => {
        Composite.clear(mesin.world, false);
        sekat = [];
        const skala = devicePixelRatio > 1.5 ? 2 : devicePixelRatio;
        L = el.clientWidth;
        T = el.clientHeight;
        el.width = L * skala;
        el.height = T * skala;
        ctx.setTransform(skala, 0, 0, skala, 0, 0);
        const jumlah = L < 480 ? 66 : 99;
        r = Math.sqrt((L * T * 0.42) / (jumlah * Math.PI * 1.35));
        const tembok = { isStatic: true, friction: 0.6 };
        Composite.add(mesin.world, [
          Bodies.rectangle(L / 2, T + 30, L + 200, 60, tembok),
          Bodies.rectangle(-30, 0, 60, T * 8, tembok),
          Bodies.rectangle(L + 30, 0, 60, T * 8, tembok),
        ]);
        biji = Array.from({ length: jumlah }, (_, i) => {
          const x = r * 2 + Math.random() * (L - r * 4);
          const body = Bodies.circle(x, -r * 2 - Math.random() * T * 1.6, r, { friction: 0.35, restitution: 0.25, density: 0.002 }, 14);
          Body.scale(body, 1.35, 1);
          Body.setAngle(body, Math.random() * Math.PI);
          return { body, lot: i % 3, tujuan: null };
        });
        Composite.add(mesin.world, biji.map((b) => b.body));
        if (status) pisahkan(true);
      };

      const tebalSekat = 10;
      const pisahkan = (v: boolean) => {
        status = v;
        clearTimeout(jatuh);
        if (sekat.length) Composite.remove(mesin.world, sekat);
        sekat = [];
        // Terangkat dulu: ke atas lot masing-masing, atau ke tempat acak saat dicampur.
        const lebar = L / 3;
        const tepi = tebalSekat + r * 1.5;
        biji.forEach((b, i) => {
          b.tujuan = {
            x: v ? lebar * b.lot + tepi + Math.random() * (lebar - tepi * 2) : tepi + Math.random() * (L - tepi * 2),
            y: T * 0.08 + ((i % 11) / 11) * T * 0.4,
          };
          b.body.collisionFilter.mask = 0;
        });
        jatuh = window.setTimeout(lepaskan, 950);
      };
      const lepaskan = () => {
        sekat = (status ? [1, 2] : []).map((n) => Bodies.rectangle((L / 3) * n, T / 2, tebalSekat, T * 3, { isStatic: true }));
        Composite.add(mesin.world, sekat);
        biji.forEach((b) => {
          if (b.tujuan) Body.setPosition(b.body, { x: b.tujuan.x, y: b.body.position.y });
          b.tujuan = null;
          b.body.collisionFilter.mask = 0xffffffff;
          Body.setVelocity(b.body, { x: 0, y: 2 });
        });
      };

      const langkah = () => {
        for (const b of biji) {
          const p = b.body.position;
          if (b.tujuan) {
            Body.setVelocity(b.body, { x: (b.tujuan.x - p.x) * 0.11, y: (b.tujuan.y - p.y) * 0.11 });
            continue;
          }
          const dx = p.x - penunjuk.x, dy = p.y - penunjuk.y;
          const j = Math.hypot(dx, dy);
          if (j < r * 4.5) {
            const dorong = Math.min(Math.hypot(penunjuk.vx, penunjuk.vy) * 0.35, 7);
            if (dorong > 0.4) Body.setVelocity(b.body, { x: b.body.velocity.x * 0.6 + (dx / (j || 1)) * dorong, y: b.body.velocity.y * 0.6 - dorong * 0.8 });
          }
          // Biji yang lolos dari kotak dikembalikan dari atas.
          if (p.y > T + 80 || p.x < -80 || p.x > L + 80) Body.setPosition(b.body, { x: L * ((b.lot + 0.5) / 3), y: -r * 3 });
        }
        penunjuk.vx *= 0.8;
        penunjuk.vy *= 0.8;
        Engine.update(mesin, LANGKAH);
      };

      const gambar = () => {
        ctx.clearRect(0, 0, L, T);
        ctx.fillStyle = "#CDB794";
        for (const s of sekat) ctx.fillRect(s.position.x - 2, T * 0.3, 4, T * 0.7);
        ctx.lineCap = "round";
        for (const { body, lot } of biji) {
          ctx.save();
          ctx.translate(body.position.x, body.position.y);
          ctx.rotate(body.angle);
          ctx.fillStyle = WARNA[lot];
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 1.33, r * 0.98, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = GARIS[lot];
          ctx.lineWidth = Math.max(1.5, r * 0.14);
          ctx.beginPath();
          ctx.moveTo(-r, r * 0.08);
          ctx.bezierCurveTo(-r * 0.35, -r * 0.42, r * 0.35, r * 0.42, r, -r * 0.08);
          ctx.stroke();
          ctx.restore();
        }
      };

      const putar = (kini: number) => {
        sisa = Math.min(sisa + kini - dulu, 60);
        dulu = kini;
        while (sisa >= LANGKAH) {
          langkah();
          sisa -= LANGKAH;
        }
        gambar();
        raf = requestAnimationFrame(putar);
      };
      // Tanpa animasi: hitung hasil akhirnya, lalu gambar sekali.
      const langsung = () => {
        if (biji.some((b) => b.tujuan)) {
          clearTimeout(jatuh);
          biji.forEach((b) => b.tujuan && Body.setPosition(b.body, b.tujuan));
          lepaskan();
        }
        for (let i = 0; i < 260; i++) langkah();
        gambar();
      };

      atur.current = (v) => {
        sudahOtomatis = true;
        pisahkan(v);
        setTerpisah(v);
        if (diam) langsung();
      };

      susun();
      if (diam) langsung();

      const io = new IntersectionObserver(([e]) => {
        if (diam || e.isIntersecting === terlihat) return;
        terlihat = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (!terlihat) return;
        dulu = performance.now();
        raf = requestAnimationFrame(putar);
        if (!sudahOtomatis) waktu.push(setTimeout(() => terlihat && !sudahOtomatis && atur.current(true), 4200));
      }, { threshold: 0.35 });
      io.observe(el);

      let lebarLama = L;
      const ro = new ResizeObserver(() => {
        if (Math.abs(el.clientWidth - lebarLama) < 2) return;
        lebarLama = el.clientWidth;
        susun();
        if (diam) langsung();
      });
      ro.observe(el);

      const gerak = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        const x = e.clientX - b.left, y = e.clientY - b.top;
        if (penunjuk.x > -900) {
          penunjuk.vx = x - penunjuk.x;
          penunjuk.vy = y - penunjuk.y;
        }
        penunjuk.x = x;
        penunjuk.y = y;
      };
      const pergi = () => Object.assign(penunjuk, { x: -999, y: -999, vx: 0, vy: 0 });
      el.addEventListener("pointermove", gerak);
      el.addEventListener("pointerleave", pergi);

      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(jatuh);
        waktu.forEach(clearTimeout);
        io.disconnect();
        ro.disconnect();
        el.removeEventListener("pointermove", gerak);
        el.removeEventListener("pointerleave", pergi);
        Composite.clear(mesin.world, false);
        Engine.clear(mesin);
      };
    });
  }, []);

  return (
    <div>
      <canvas
        ref={kanvas}
        role="img"
        aria-label={terpisah ? "Biji kopi dari tiga kebun tersusun dalam tiga lot" : "Biji kopi dari tiga kebun tercampur dalam satu tumpukan"}
        className="block h-[340px] w-full touch-pan-y rounded-b-3xl border-x-4 border-b-4 border-[#CDB794] md:h-[440px]"
      />
      <div aria-hidden className={`mt-3 grid grid-cols-3 text-center font-semibold transition-opacity duration-500 ${terpisah ? "opacity-100" : "opacity-0"}`}>
        <span>Kebun A</span><span>Kebun B</span><span>Kebun C</span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button type="button" onClick={() => atur.current(!terpisah)} className="tombol bg-sangrai text-krim">
          {terpisah ? "Campur lagi" : "Pisahkan per kebun"}
        </button>
        <p aria-live="polite" className="text-muted-foreground">
          {terpisah ? "Tiga kebun, tiga lot. Asalnya bisa ditunjuk." : "Tiga kebun, satu tumpukan. Asalnya hilang."}
        </p>
      </div>
    </div>
  );
}
