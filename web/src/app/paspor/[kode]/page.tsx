import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import ScrambleIn from "@/components/fancy/text/scramble-in";
import { Batang, Judul } from "@/components/telara/motion-bits";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { LotQR } from "@/components/telara/lot-qr";
import { angka } from "@/lib/bisnis";
import { kegiatan } from "@/lib/kegiatan";
import { aset } from "@/lib/site";
import { batasWajar, cariLot, lots, titik } from "@/lib/lot";

export const dynamicParams = false;
export const generateStaticParams = () => lots.map((l) => ({ kode: l.slug }));

export async function generateMetadata({ params }: PageProps<"/paspor/[kode]">): Promise<Metadata> {
  const lot = cariLot((await params).kode);
  return { title: lot ? `Paspor ${lot.kode}` : "Lot tidak ditemukan" };
}

export default async function Paspor({ params }: PageProps<"/paspor/[kode]">) {
  const lot = cariLot((await params).kode);
  if (!lot) notFound();
  const setoran = lot.kebun.reduce((t, k) => t + k.setoran, 0);
  const hasil = [
    `${lot.kebun.length} kebun tercatat, semuanya di bawah 4 ha.`,
    `${lot.karung} karung berkode ${lot.kode}.`,
    `${angka(setoran)} kg diolah menjadi ${angka(lot.berat)} kg. Skor cupping ${angka(lot.skor, 2)}.`,
    "Tidak ada tanda pembukaan hutan di titik kebun.",
    "Sampel disetujui pembeli.",
  ];

  return (
    <>
      <section className="bg-sangrai text-krim">
        <div className="wadah grid items-center gap-10 py-14 md:grid-cols-[1fr_auto] md:py-20">
          <div className="min-w-0">
            {lot.contoh && (
              <p className="mb-6 w-fit rounded-lg bg-amber-telara px-4 py-2 font-semibold text-sangrai">
                Contoh. Petani, titik kebun, dan hasil uji di halaman ini bukan data asli.
              </p>
            )}
            <Judul tag="h1" effect="pop">Paspor lot</Judul>
            <p className="mt-2 text-xl font-semibold break-words text-amber-telara"><ScrambleIn text={lot.kode} scrambleSpeed={45} characters="ABCDEFGHKLMNPRSTUV0123456789" /></p>
            <p className="mt-4 max-w-xl text-lg">
              Fine Robusta dari Kepahiang, Bengkulu. Green bean {angka(lot.berat)} kg dalam {lot.karung} karung.
            </p>
          </div>
          <LotQR slug={lot.slug} pindai className="size-44 md:size-52" />
        </div>
      </section>

      <section className="wadah grid gap-12 py-16 md:grid-cols-[1fr_1.4fr] md:gap-20 md:py-24">
        <div>
          <h2 className="font-heading text-3xl font-bold">Mutu</h2>
          <p className="mt-4 font-heading text-8xl leading-none font-bold text-tembaga"><NumberTicker className="normal-nums" value={lot.skor} decimalPlaces={2} /></p>
          <p className="mt-2 text-lg">Skor cupping. Batas Fine Robusta kami 80.</p>
          <dl className="mt-6">
            {[
              ["Kadar air", `${angka(lot.kadarAir, 1)}%`],
              ["Catatan rasa", lot.rasa],
              ["Lolos sortasi", `${angka((lot.berat / setoran) * 100)}%`],
            ].map(([a, b]) => (
              <div key={a} className="flex justify-between gap-6 border-t border-border py-3">
                <dt className="text-muted-foreground">{a}</dt>
                <dd className="text-right font-semibold">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="font-heading text-3xl font-bold">Asal kebun</h2>
          <p className="mt-3 max-w-xl text-lg">
            Setoran setiap petani dibandingkan dengan hasil wajar kebunnya, yaitu 776 kg per hektare.
          </p>
          <ul className="mt-6 space-y-4">
            {lot.kebun.map((k) => {
              const batas = batasWajar(k);
              return (
                <li key={k.kode} className="rounded-xl bg-card p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-bold">{k.petani}</h3>
                    <p className="text-muted-foreground tabular-nums">{titik(k.lat)}, {titik(k.lon)}</p>
                  </div>
                  <div aria-hidden className="mt-4 h-3 overflow-hidden rounded-r bg-secondary">
                    <Batang persen={(k.setoran / batas) * 100} className="bg-tembaga" />
                  </div>
                  <p className="mt-2">
                    <strong>{angka(k.setoran)} kg</strong> dari batas wajar {angka(batas)} kg, kebun {angka(k.luas, 1)} ha
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-tembaga text-white">
        <div className="wadah py-16 md:py-24">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">Yang sudah dikerjakan pada lot ini</h2>
          <ol className="mt-8">
            {kegiatan.map((k, i) => (
              <li key={k.judul}>
                <BlurFade inView offset={40} direction="left" duration={0.5} className="grid gap-x-8 gap-y-1 border-t border-white/35 py-5 md:grid-cols-2">
                <h3 className="text-lg font-bold">{k.judul}</h3>
                <p className="text-lg">{hasil[i]}</p>
              </BlurFade>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wadah py-16 md:py-24">
        <h2 className="font-heading text-3xl font-bold">Berkas lokasi untuk importir</h2>
        <p className="mt-3 max-w-2xl text-lg">
          Berkas ini membantu operator Uni Eropa menyusun Due Diligence Statement di TRACES. Paspor Telara tidak
          menggantikan pernyataan itu.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={aset(`/paspor/${lot.slug}/lokasi.geojson`)} download={`${lot.kode}.geojson`} className="tombol bg-sangrai text-krim"><Download className="size-5" aria-hidden /> Unduh GeoJSON</a>
          <a href={aset(`/paspor/${lot.slug}/lokasi.csv`)} download={`${lot.kode}.csv`} className="tombol border-2 border-sangrai"><Download className="size-5" aria-hidden /> Unduh CSV</a>
        </div>
      </section>
    </>
  );
}
