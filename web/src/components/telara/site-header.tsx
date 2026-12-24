import Image from "next/image";
import Link from "next/link";
import { aset } from "@/lib/site";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";
import { MobileMenu } from "./mobile-menu";
import { GarisGulir } from "./motion-bits";

const tautan = [
  { href: "/#perjalanan", label: "Cara kerja" },
  { href: "/#kopi", label: "Kopi kami" },
  { href: "/paspor/contoh-01", label: "Contoh paspor" },
  { href: "/bisnis", label: "Model bisnis" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-sangrai text-krim">
      <div className="wadah flex h-16 items-center justify-between gap-6">
        <Link href="/" className="shrink-0 rounded focus-visible:outline-3 focus-visible:outline-amber-telara">
          <Image src={aset("/brand/telara-horizontal-terbalik.svg")} alt="Telara, beranda" width={122} height={39} unoptimized loading="eager" />
        </Link>
        <nav aria-label="Utama" className="hidden items-center gap-8 lg:flex">
          {tautan.map((t) => (
            <Link key={t.href} href={t.href} className="rounded py-2 focus-visible:outline-3 focus-visible:outline-amber-telara">
              <LetterSwapForward label={t.label} staggerDuration={0.015} />
            </Link>
          ))}
          <Link href="/#sampel" className="tombol min-h-10 bg-amber-telara py-2 text-sangrai">
            Minta sampel
          </Link>
        </nav>
        <MobileMenu tautan={[...tautan, { href: "/#sampel", label: "Minta sampel" }]} />
      </div>
      <GarisGulir />
    </header>
  );
}
