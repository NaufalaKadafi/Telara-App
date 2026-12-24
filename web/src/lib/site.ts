const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  /** Isi saat kontak resmi sudah ada. Format: 62812xxxx, tanpa tanda plus. */
  whatsapp: "",
  /** Alamat lengkap web setelah online, dipakai isi QR. Diisi otomatis oleh workflow deploy. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, ""),
  base,
};

/** Alamat berkas di folder public atau unduhan. `<Link>` tidak membutuhkannya. */
export const aset = (path: string) => `${base}${path}`;
