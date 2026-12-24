const KOLOM = 14;
const BARIS = 8;

/** Tirai kotak QR yang membuka setiap kali halaman berganti. */
export function PixelWipe() {
  return (
    <div aria-hidden className="tirai pointer-events-none fixed inset-0 z-30 grid" style={{ gridTemplateColumns: `repeat(${KOLOM}, 1fr)` }}>
      {Array.from({ length: KOLOM * BARIS }, (_, i) => (
        <span
          key={i}
          className={i % 5 === 2 ? "bg-tembaga" : "bg-sangrai"}
          style={{ animationDelay: `${((i * 37) % (KOLOM * BARIS)) * 3.5}ms` }}
        />
      ))}
    </div>
  );
}
