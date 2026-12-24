import Link from "next/link";
import PixelTrail from "@/components/fancy/background/pixel-trail";
import SplitText from "@/components/SplitText";
import { ActivityStrip } from "@/components/telara/activity-strip";
import { BeanPit } from "@/components/telara/bean-pit";
import { CatCup } from "@/components/telara/cat-cup";
import { ExportGlobe } from "@/components/telara/export-globe";
import { Journey } from "@/components/telara/journey";
import { Judul } from "@/components/telara/motion-bits";
import { Network } from "@/components/telara/network";
import { OrderBuilder } from "@/components/telara/order-builder";
import { BlurFade } from "@/components/ui/blur-fade";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const janji = [
  { judul: "Satu asal", isi: "Robusta dari Kepahiang, tidak dicampur dengan daerah lain." },
  { judul: "Mutu diuji per lot", isi: "Target skor cupping 80 ke atas. Kirimannya mengikuti sampel yang kamu setujui." },
  { judul: "Pesanan kecil diterima", isi: "Mulai 100 sampai 1.000 kg. Tidak perlu membeli satu kontainer." },
  { judul: "Petani tercatat namanya", isi: "Pembeli tahu kebun mana yang menghasilkan kopinya." },
];

const tanya = [
  {
    t: "Apakah QR Telara menggantikan dokumen EUDR?",
    j: "Tidak. Due Diligence Statement (DDS) diajukan oleh operator Uni Eropa di sistem TRACES. QR Telara memudahkan pemeriksaan cepat, sedangkan berkas GeoJSON dan CSV membantu operator menyusun DDS.",
  },
  {
    t: "Bagaimana mencegah kopi dari kebun lain ikut masuk?",
    j: "QR saja tidak mencegah kecurangan. Karung diberi kode sejak diterima dan lot dipisah secara fisik. Berat setoran juga dibandingkan dengan luas kebun, memakai rata-rata Kepahiang 776 kg per hektare. Setoran yang tidak wajar ditahan dan diperiksa ke kebun.",
  },
  {
    t: "Bagaimana kalau skornya di bawah 80?",
    j: "Lot itu tidak dijual sebagai Fine Robusta. Karena itu sampel diuji dulu sebelum kami membeli penuh.",
  },
  {
    t: "Apakah kopinya memakai nama Indikasi Geografis?",
    j: "Kopi Robusta Kepahiang sudah punya sertifikat Indikasi Geografis. Telara baru mencantumkan nama itu di kemasan setelah kami atau pemasok kami sah sebagai pemakainya.",
  },
  {
    t: "Apakah petani harus membayar aplikasi?",
    j: "Tidak. Telara menjual kopi, bukan aplikasi. Pendapatan kami datang dari kopi yang terjual.",
  },
];

export default function Beranda() {
  return (
    <>
      <section className="relative overflow-hidden bg-sangrai text-krim">
        <PixelTrail pixelSize={56} fadeDuration={900} className="hidden motion-reduce:hidden md:block" pixelClassName="shrink-0 rounded-lg bg-tembaga" />
        <div className="wadah pointer-events-none relative grid items-end gap-8 pt-12 md:min-h-[calc(100svh-4rem)] md:grid-cols-[1.15fr_1fr] md:pt-6">
          <div className="self-center md:pb-16">
            <SplitText
              tag="h1"
              text="Setiap biji punya asal"
              trigger="load"
              effect="pop"
              hoverEffect="wave"
              splitType="words, chars"
              textAlign="left"
              delay={28}
              duration={0.8}
              className="pointer-events-auto font-heading text-[clamp(3.25rem,8.2vw,7rem)] -mb-[0.2em] pb-[0.2em] leading-[1] font-bold tracking-[-0.03em]"
            />
            <p className="mt-6 max-w-lg text-lg text-krim/90 md:text-xl">
              Green bean Fine Robusta Kepahiang, dijual per lot untuk roastery. Pindai QR di karungnya, dan kamu tahu kebun,
              mutu, serta hasil cek hutannya.
            </p>
            <div className="pointer-events-auto mt-8 flex w-fit flex-wrap gap-3">
              <Link href="#sampel" className="tombol bg-amber-telara text-sangrai">Minta sampel</Link>
              <Link href="#perjalanan" className="tombol border-2 border-krim/50 text-krim hover:bg-krim/10">Lihat cara kerjanya</Link>
            </div>
          </div>
          <CatCup className="pointer-events-auto mx-auto -mb-[9%] w-[min(82%,24rem)] md:w-full md:max-w-none" />
        </div>
      </section>

      <ActivityStrip />

      <section className="wadah grid items-center gap-12 py-20 md:grid-cols-2 md:gap-20 md:py-28">
        <div>
          <Judul className="judul">Kopi bagus kehilangan namanya di tumpukan</Judul>
          <div className="mt-6 max-w-lg space-y-4 text-lg">
            <p>
              Robusta Kepahiang sudah punya sertifikat Indikasi Geografis. Di pasar, kopinya masih dijual campur, tanpa
              penilaian mutu dan tanpa titik kebun.
            </p>
            <p>Telara membeli, memisahkan, dan menjualnya per lot. Nama petaninya tetap ikut sampai ke roastery.</p>
          </div>
        </div>
        <BeanPit />
      </section>

      <Journey />

      <section id="kopi" className="wadah grid gap-14 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <Judul className="judul">Lot kecil untuk roastery yang peduli asal</Judul>
          <dl className="mt-8">
            {janji.map((j, i) => (
              <BlurFade key={j.judul} inView delay={i * 0.12} offset={36} direction="left" duration={0.6} className="border-t border-border py-5">
                <dt className="font-heading text-xl font-bold">{j.judul}</dt>
                <dd className="mt-1 text-lg text-muted-foreground">{j.isi}</dd>
              </BlurFade>
            ))}
          </dl>
        </div>
        <OrderBuilder />
      </section>

      <section className="bg-secondary">
        <div className="wadah py-20 md:py-28">
          <Judul className="judul max-w-3xl">Enam pihak yang kami butuhkan</Judul>
          <p className="mt-5 max-w-2xl text-lg">
            Telara tidak membangun pabrik di awal. Kami menghubungkan orang yang sudah ahli di bidangnya. Kerja sama
            ini masih rencana sampai ada kesepakatan tertulis.
          </p>
          <Network />
        </div>
      </section>

      <section className="overflow-hidden bg-sangrai text-krim">
        <div className="wadah grid items-center gap-10 py-20 md:grid-cols-2 md:py-24">
          <div>
            <Judul className="judul">Eropa setelah lot kecilnya terbukti</Judul>
            <div className="mt-6 max-w-lg space-y-4 text-lg text-krim/90">
              <p>
                Kami mulai dari roastery di Indonesia. Setelah ada pembeli yang memesan ulang, sampel dikirim ke
                importir dan roastery Eropa.
              </p>
              <p>Titik kebun sudah dicatat sejak lot pertama, jadi datanya siap saat importir memintanya.</p>
            </div>
            <Link href="/bisnis#ekspor" className="tombol mt-8 border-2 border-krim/50 hover:bg-krim/10">Lihat batas harga ekspor</Link>
          </div>
          <BlurFade inView offset={90} duration={1.1} direction="up" blur="0px">
            <ExportGlobe />
          </BlurFade>
        </div>
      </section>

      <section className="wadah grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <Judul className="judul">Yang sering ditanyakan</Judul>
        <Accordion>
          {tanya.map((x) => (
            <AccordionItem key={x.t} value={x.t}>
              <AccordionTrigger className="py-5 text-lg font-semibold">{x.t}</AccordionTrigger>
              <AccordionContent className="max-w-2xl pb-6 text-base">{x.j}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
