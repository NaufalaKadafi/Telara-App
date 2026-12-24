# Telara

Web untuk Telara, Fine Robusta dari Kepahiang, Bengkulu, yang dijual per lot. Setiap lot punya paspor digital: pindai QR di karung, lalu lihat asal kebun, hasil uji, dan perjalanan bijinya.

## Isi web

| Halaman | Isi |
| --- | --- |
| Beranda | Lima kegiatan utama Telara dari kebun sampai pengiriman, mitra, pasar ekspor, dan formulir pesan sampel |
| `/paspor/contoh-01/` | Contoh paspor lot, lengkap dengan unduhan GeoJSON dan CSV |
| `/bisnis/` | Model bisnis, asumsi, hitungan keuangan, dan peta jalan |

Data lot `TLR-KPH-CONTOH-01` adalah **data contoh**, bukan petani atau hasil uji sungguhan.

## Menjalankan di komputer

Butuh Node.js 24.

```bash
cd web
npm install
npm run dev
```

Buka http://localhost:3000. Untuk membuat versi siap terbit, jalankan `npm run build`; hasilnya ada di `web/out`.

## Menerbitkan di GitHub Pages

1. Buka **Settings > Pages**, lalu pilih **Source: GitHub Actions**.
2. Buka **Actions > Bangun dan terbitkan web > Run workflow**.

Setelah itu setiap push ke `main` langsung memperbarui web. Alamat web dan isi QR diatur otomatis dari nama repositori.

## Mengubah isi

| Yang diubah | Berkas |
| --- | --- |
| Nomor WhatsApp | `web/src/lib/site.ts` |
| Data lot dan kebun | `web/src/lib/lot.ts` |
| Kegiatan utama | `web/src/lib/kegiatan.ts` |
| Asumsi dan hitungan bisnis | `web/src/lib/bisnis.ts` |

## Teknologi

Next.js, React, TypeScript, Tailwind CSS, GSAP, Motion, matter-js, dan cobe. Beberapa komponen berasal dari [shadcn/ui](https://ui.shadcn.com), [Magic UI](https://magicui.design), [Fancy Components](https://fancycomponents.dev), dan [React Bits](https://reactbits.dev), dan tetap mengikuti lisensi masing-masing.
