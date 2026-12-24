import type { Metadata } from "next";
import { JalurGulir } from "@/components/telara/jalur-gulir";
import { Batang, Judul } from "@/components/telara/motion-bits";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { angka, asumsi, bahanBaku, biayaLain, cogsPerKg, juta, labaKontainer, proyeksi, rp } from "@/lib/bisnis";
import { kegiatan } from "@/lib/kegiatan";

export const metadata: Metadata = {
  title: "Model bisnis",
  description: "Business Model Canvas, biaya, proyeksi tiga tahun, dan roadmap Telara.",
};

const blok = [
  { n: "Key Partnerships", k: "lg:col-span-2 lg:row-span-2", i: ["Petani dan koperasi: robusta petik merah, target 17 petani di tahun 1", "Pemegang sertifikat IG: pengesahan hak pakai", "Penyedia hulling dan sortasi: jasa per kg", "Q-Grader: uji mutu per lot", "Forwarder dan eksportir: logistik dan dokumen", "Roastery: pembeli lot kecil dan penguji rasa"] },
  { n: "Key Activities", k: "lg:col-span-2 bg-tembaga text-white", i: kegiatan.map((k) => k.judul) },
  { n: "Value Propositions", k: "lg:col-span-2 lg:row-span-2", i: ["Fine Robusta dari satu asal, dipisah per lot", "Target skor cupping 80 ke atas, sesuai sampel", "Paspor QR: petani, kode lot, dan titik kebun", "GeoJSON/CSV dan cek awal tutupan hutan untuk EUDR", "Pesanan 100–1.000 kg tanpa syarat satu kontainer", "Petani tercatat namanya"] },
  { n: "Customer Relationships", k: "lg:col-span-2", i: ["Kontrak per musim panen", "Persetujuan sampel sebelum kirim", "Laporan mutu dan asal setiap lot"] },
  { n: "Customer Segments", k: "lg:col-span-2 lg:row-span-2", i: ["Awal: roastery specialty dan artisan di Indonesia yang sudah menjual single origin", "Kebutuhan: mutu konsisten, cerita kebun, dan bukti asal", "Lanjut: importir dan roastery Eropa yang butuh data geolokasi EUDR"] },
  { n: "Key Resources", k: "lg:col-span-2", i: ["Jaringan petani mitra dan stok per lot", "Alat ukur, cupping, dan segregasi", "Web, data kebun, dan hak pakai IG", "Tim QC dan pendamping lapangan"] },
  { n: "Channels", k: "lg:col-span-2", i: ["Penjualan langsung dan pre-order B2B", "Sample box 200–300 g dan sesi cupping", "Pameran kopi dan rujukan Q-Grader", "Web dan paspor QR"] },
  { n: "Cost Structure", k: "lg:col-span-5", i: ["Bahan baku sekitar 85% dari COGS", "Olah titip, QC, kemasan, dan pengiriman", "OPEX ramping, tanpa pabrik atau gudang besar di tahun 1"] },
  { n: "Revenue Streams", k: "lg:col-span-5", i: ["Utama: margin green bean", "Pendukung: sample box dan custom processing, di luar proyeksi", "Lanjutan: ekspor kontainer dan roasted coffee ke Eropa"] },
];

const roadmap = [
  { f: "Bulan 0–3: validasi", i: "Wawancara 10 roastery dan 15 petani, data 15 kebun, uji 3 sampel, dan halaman QR sederhana.", l: "Minimal satu sampel berskor 80 ke atas dan dua minat beli tertulis." },
  { f: "Bulan 4–8: pilot lot kecil", i: "Jual 100 kg, 300 kg, lalu 1 ton. Uji pemisahan lot dan uang muka.", l: "Tiga pembeli membayar dan satu memesan ulang." },
  { f: "Bulan 9–12: siap ekspor", i: "Capai total 5 ton, lengkapi legalitas, kirim sampel ke importir, dan uji berkas lokasi.", l: "Ada pembeli yang memberi harga dan menerima format datanya." },
];

const p = proyeksi();
const turun = proyeksi({ jual: asumsi.hargaJual * 0.9 });
const naik = proyeksi({ beli: asumsi.hargaBeli * 1.1 });
const labaKg = asumsi.hargaJual - cogsPerKg();
const rincian = [{ nama: "Bahan baku bersih", nilai: bahanBaku() }, ...biayaLain, { nama: "Laba kotor", nilai: labaKg }];

const baris: [string, (x: (typeof p)[number]) => string, boolean?][] = [
  ["Volume (ton)", (x) => angka(x.volume / 1000)],
  ["Omzet", (x) => juta(x.omzet)],
  ["COGS", (x) => juta(x.cogs)],
  ["Laba kotor", (x) => juta(x.labaKotor)],
  ["OPEX", (x) => juta(x.opex)],
  ["Penyusutan", () => juta(asumsi.penyusutan)],
  ["Pajak 0,5% omzet", (x) => juta(x.pajak)],
  ["Laba bersih", (x) => juta(x.labaBersih), true],
];

const th = "whitespace-nowrap py-3 pl-3 sm:pl-4 text-right font-semibold first:pl-0 first:text-left";
const td = "border-t border-border py-3 pl-4 text-right tabular-nums";
const thBaris = "border-t border-border py-3 text-left font-normal";

export default function Bisnis() {
  return (
    <>
      <section className="bg-sangrai text-krim">
        <div className="wadah py-16 md:py-24">
          <Judul tag="h1" className="judul max-w-4xl">Mulai dari lot kecil, ekspor setelah harganya masuk akal</Judul>
          <p className="mt-5 max-w-2xl text-lg text-krim/90">
            Setiap kilogram memberi laba kotor {rp(labaKg)}. Tahun pertama kira-kira impas pada 5 ton.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 md:grid-cols-5">
            {[
              { a: "Modal awal", d: "Rp", v: 114.6, s: " jt", n: 1 },
              { a: "Balik modal", d: "", v: 2.1, s: " tahun", n: 1 },
              { a: "NPV (10%)", d: "Rp", v: 153.2, s: " jt", n: 1 },
              { a: "IRR", d: "", v: 52.3, s: "%", n: 1 },
              { a: "Omzet 3 tahun", d: "Rp", v: 4.05, s: " M", n: 2 },
            ].map(({ a, d, v, s, n }) => (
              <div key={a} className="flex flex-col-reverse justify-end">
                <dt className="text-krim/80">{a}</dt>
                <dd className="font-heading text-2xl font-bold whitespace-nowrap text-amber-telara lg:text-3xl">{d}<NumberTicker value={v} decimalPlaces={n} />{s}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-9 max-w-3xl border-t border-krim/25 pt-5">
            Angka di halaman ini adalah proyeksi. Harga jual {rp(asumsi.hargaJual)}/kg dan sebagian besar biayanya belum
            dibuktikan dengan penawaran atau transaksi. Balik modal, NPV, dan IRR menghitung modal kerja kembali di
            akhir tahun ketiga. Tanpa itu, NPV menjadi Rp85,1 juta dan IRR 37,3%.
          </p>
        </div>
      </section>

      <section className="wadah py-16 md:py-24">
        <Judul className="judul">Business Model Canvas</Judul>
        <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-10">
          {blok.map((b, i) => (
            <BlurFade key={b.n} inView delay={i * 0.07} offset={44} direction="up" duration={0.55} className={`rounded-xl p-5 ${b.k.includes("bg-") ? "" : "bg-card"} ${b.k}`}>
              <h3 className="font-heading text-lg font-bold">{b.n}</h3>
              <ul className="mt-3 space-y-2 text-[0.9375rem] leading-snug">
                {b.i.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </BlurFade>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="wadah py-16 md:py-24">
          <Judul className="judul">Ruang pasarnya</Judul>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ["US$577,69 juta", "TAM", "Ekspor kopi Indonesia ke Eropa pada 2025, semua jenis: 116.210 ton."],
              ["Rp90,8 miliar", "SAM", "Perkiraan 5% produksi Kepahiang yang berpotensi fine: 1.009 ton."],
              ["Rp2,25 miliar", "SOM tahun 3", "Target domestik 25 ton, setara 2,5% SAM."],
            ].map(([v, n, i]) => (
              <div key={n} className="border-t-2 border-sangrai pt-5">
                <dt className="font-semibold">{n}</dt>
                <dd>
                  <span className="mt-1 block font-heading text-4xl font-bold">{v}</span>
                  <span className="mt-3 block text-lg">{i}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wadah grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <Judul>{`Dari ${rp(asumsi.hargaJual)}, sebagian besar kembali ke kopi`}</Judul>
          <p className="mt-5 text-lg">
            Bahan baku memakan 71% harga jual. Karena itu, harga beli lebih menentukan daripada penghematan di biaya
            lain.
          </p>
          <p className="mt-4 text-lg">
            Perbandingannya, robusta curah menyisakan laba kotor sekitar Rp2.500/kg. Fine Robusta {rp(labaKg)}/kg.
          </p>
        </div>
        <ul aria-label="Rincian harga jual per kilogram" className="space-y-3">
          {rincian.map((r) => {
            const laba = r.nama === "Laba kotor";
            return (
              <li key={r.nama}>
                <div className={`flex justify-between gap-4 ${laba ? "font-bold" : ""}`}>
                  <span>{r.nama}</span>
                  <span className="tabular-nums">{rp(r.nilai)}</span>
                </div>
                <div aria-hidden className="mt-1.5 h-3.5 bg-secondary">
                  <Batang persen={(r.nilai / asumsi.hargaJual) * 100} className={laba ? "bg-tembaga" : "bg-[#8A6A52]"} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-card">
        <div className="wadah py-16 md:py-24">
          <Judul className="judul">Laba baru terasa di tahun kedua</Judul>
          <p className="mt-4 text-lg">Hanya penjualan domestik, dalam juta rupiah.</p>
          <div className="mt-8 grid gap-14 lg:grid-cols-2">
            <div className="overflow-x-auto">
              <table className="w-full text-[0.9375rem] sm:text-base">
                <thead>
                  <tr><th className={th}>Pos</th>{[1, 2, 3].map((t) => <th key={t} className={th}>Tahun {t}</th>)}</tr>
                </thead>
                <tbody>
                  {baris.map(([n, f, tebal]) => (
                    <tr key={n} className={tebal ? "font-bold" : ""}>
                      <th scope="row" className={`${thBaris} ${tebal ? "font-bold!" : ""}`}>{n}</th>
                      {p.map((x) => <td key={x.volume} className={td}>{f(x)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold">Titik impas dibanding target</h3>
              <ul className="mt-5 space-y-6">
                {p.map((x, i) => (
                  <li key={x.volume}>
                    <div className="flex flex-wrap justify-between gap-x-4">
                      <strong>Tahun {i + 1}</strong>
                      <span>impas {angka(x.bep)} kg dari target {angka(x.volume)} kg</span>
                    </div>
                    <div aria-hidden className="mt-2 h-5 bg-secondary">
                      <Batang persen={(x.bep / x.volume) * 100} className="bg-tembaga" />
                    </div>
                    <p className="mt-1.5 text-muted-foreground">Jarak aman {angka(x.aman * 100)}%, atau {angka(x.bep / 12)} kg per bulan untuk impas</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="wadah grid gap-14 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="font-heading text-3xl font-bold md:text-4xl">Harga meleset 10%, bisnis ini rugi</h2>
          <p className="mt-4 text-lg">
            Karena itu harga jual dan harga beli disepakati pada waktu yang berdekatan. Kopi dibeli setelah ada pesanan.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-[0.9375rem] sm:text-base">
              <caption className="pb-2 text-left text-muted-foreground">Laba bersih, juta rupiah</caption>
              <thead><tr><th className={th}>Skenario</th>{[1, 2, 3].map((t) => <th key={t} className={th}>Tahun {t}</th>)}</tr></thead>
              <tbody>
                {([["Dasar", p], ["Harga jual turun 10%", turun], ["Harga beli naik 10%", naik]] as const).map(([n, d]) => (
                  <tr key={n}>
                    <th scope="row" className={thBaris}>{n}</th>
                    {d.map((x) => <td key={x.volume} className={`${td} ${x.labaBersih < 0 ? "font-bold text-[#9A4412]" : ""}`}>{juta(x.labaBersih)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div id="ekspor">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">Kontainer berangkat hanya di atas US$4,30/kg</h2>
          <p className="mt-4 text-lg">
            Robusta London pada 22 Desember 2026 berada di US$2,84/kg. Ekspor butuh premium sekitar US$1,46/kg hanya
            untuk impas.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-[0.9375rem] sm:text-base">
              <caption className="pb-2 text-left text-muted-foreground">Laba kotor per kontainer 19,2 ton, kurs Rp18.000</caption>
              <thead><tr><th className={th}>Harga FOB per kg</th><th className={th}>Juta rupiah</th></tr></thead>
              <tbody>
                {[5, 4.5, 4.3, 3.34, 2.84].map((f) => {
                  const l = labaKontainer(f);
                  return (
                    <tr key={f}>
                      <th scope="row" className={thBaris}>US${angka(f, 2)}{f === 2.84 && " (harga London)"}</th>
                      <td className={`${td} ${l < -1e6 ? "font-bold text-[#9A4412]" : ""}`}>{f === 4.3 ? "Impas" : juta(l, 0)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="wadah grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <Judul className="judul">Modal awal Rp114,6 juta</Judul>
            <p className="mt-5 text-lg">
              Rencana sumbernya: hibah atau inkubasi kampus 40%, modal tim 30%, dan pinjaman KUR atau kemitraan 30%.
            </p>
            <p className="mt-4 text-lg">Di tahun pertama, pendiri belum menerima gaji penuh.</p>
          </div>
          <ul className="space-y-6">
            {[
              ["Stok lot perdana 1 ton", 75.6, "Modal kerja untuk membeli dan mengolah kopi."],
              ["Aset dan perizinan", 24, "Web QR 8, alat ukur 6, alat cupping 4, segregasi 3, badan usaha 3."],
              ["Cadangan operasional 3 bulan", 15, "Seperempat OPEX tahun pertama."],
            ].map(([n, v, i]) => (
              <li key={n as string}>
                <div className="flex justify-between gap-4 text-lg font-bold"><span>{n}</span><span className="whitespace-nowrap">Rp{angka(v as number, 1)} jt</span></div>
                <div aria-hidden className="mt-2 h-4 bg-background"><Batang persen={((v as number) / 114.6) * 100} className="bg-sangrai" /></div>
                <p className="mt-2">{i}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="overflow-hidden py-16 md:py-24">
        <div className="wadah">
          <Judul className="judul">Dua belas bulan pertama</Judul>
          <p className="mt-4 max-w-2xl text-lg">Setiap tahap punya syarat. Kalau belum lolos, kami tidak lanjut.</p>
          <div className="mt-10">
            <JalurGulir>
          <ol className="space-y-12 pb-4">
            {roadmap.map((r) => (
              <li key={r.f}>
                <h3 className="font-heading text-2xl font-bold">{r.f}</h3>
                <p className="mt-2 text-lg">{r.i}</p>
                <p className="mt-3 w-fit rounded-lg bg-card px-4 py-2.5"><strong>Lolos jika:</strong> {r.l}</p>
              </li>
            ))}
          </ol>
            </JalurGulir>
          </div>
        </div>
      </section>
    </>
  );
}
