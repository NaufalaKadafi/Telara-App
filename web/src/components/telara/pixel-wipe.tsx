const KOLOM = 18;
const BARIS = 5;
const WARNA = ["fill-tembaga", "fill-amber-telara", "fill-tembaga", "fill-sangrai"];

/** Tepi tirai: makin ke bawah kotaknya makin jarang, seperti modul QR yang terlepas. */
const kotak = Array.from({ length: KOLOM * BARIS }, (_, i) => ({ x: i % KOLOM, y: Math.floor(i / KOLOM), acak: (i * 37 + ((i * i) % 23) * 5) % 100 }))
  .filter((k) => k.acak < 92 - k.y * 18);

/**
 * Tirai kotak QR yang tersapu ke atas setiap kali halaman berganti.
 * Seluruh tirai satu lapisan dan hanya `transform` yang bergerak, jadi tetap mulus saat halaman masih memuat.
 */
export function PixelWipe() {
  return (
    <div aria-hidden className="tirai pointer-events-none fixed inset-x-0 top-0 z-30">
      <div className="h-lvh bg-sangrai" />
      <svg viewBox={`0 0 ${KOLOM} ${BARIS}`} className="-mt-px block w-full" shapeRendering="crispEdges">
        {kotak.map((k) => (
          <rect key={`${k.x}-${k.y}`} x={k.x} y={k.y} width={1} height={1} className={WARNA[k.acak % WARNA.length]} />
        ))}
      </svg>
    </div>
  );
}
