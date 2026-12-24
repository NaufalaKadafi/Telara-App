/** Menjalankan `mulai` sekali saat elemen hampir terlihat, supaya kerja berat tidak mengganggu animasi pembuka. */
export function saatDekat(el: Element, mulai: () => (() => void) | void) {
  let bersihkan: (() => void) | void;
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      bersihkan = mulai();
    },
    { rootMargin: "500px 0px" },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    bersihkan?.();
  };
}
