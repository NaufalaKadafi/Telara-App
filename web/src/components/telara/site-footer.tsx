import Image from "next/image";
import Link from "next/link";
import { aset } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-sangrai text-krim">
      <div className="wadah grid gap-10 py-14 md:grid-cols-[1fr_auto]">
        <div className="max-w-xl space-y-4">
          <Image src={aset("/brand/telara-horizontal-terbalik.svg")} alt="Telara" width={150} height={48} unoptimized />
          <p>Fine Robusta dari Kepahiang, Bengkulu. Dijual per lot, dengan bukti asal yang bisa diperiksa.</p>
          <p className="text-sm text-krim/75">
            Telara masih dalam tahap persiapan. Data lot di situs ini adalah contoh. Nama Indikasi Geografis baru
            dicantumkan di kemasan setelah hak pakainya sah.
          </p>
        </div>
        <nav aria-label="Kaki halaman" className="flex flex-col gap-1">
          <Link className="py-2 hover:underline" href="/#perjalanan">Cara kerja</Link>
          <Link className="py-2 hover:underline" href="/paspor/contoh-01">Contoh paspor</Link>
          <Link className="py-2 hover:underline" href="/bisnis">Model bisnis</Link>
          <Link className="py-2 hover:underline" href="/#sampel">Minta sampel</Link>
        </nav>
      </div>
    </footer>
  );
}
