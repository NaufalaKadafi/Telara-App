import Link from "next/link";

export default function TidakAda() {
  return (
    <section className="wadah py-28">
      <h1 className="judul">Halaman atau lot ini tidak ada</h1>
      <p className="mt-4 text-lg">Periksa lagi kode lotnya, atau buka contoh paspor kami.</p>
      <Link href="/paspor/contoh-01" className="tombol mt-8 bg-sangrai text-krim">Buka contoh paspor</Link>
    </section>
  );
}
