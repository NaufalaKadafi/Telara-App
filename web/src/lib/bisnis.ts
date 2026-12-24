// Semua angka keuangan diturunkan dari asumsi di sini. Ubah asumsi, halaman ikut berubah.
export const asumsi = {
  hargaJual: 90_000,
  hargaBeli: 62_000,
  rendemen: 0.85,
  hargaAsalan: 50_000,
  pajak: 0.005,
  penyusutan: 8_000_000,
  kurs: 18_000,
  cogsEkspor: 77_418,
  kontainerKg: 19_200,
  produktivitas: 776, // kg/ha: 20.188,3 ton / 26.007 ha
  porsiPanen: 0.3,
  lahanPetani: 1.5,
};

export const biayaLain = [
  { nama: "Hulling dan sortasi titip", nilai: 3_000 },
  { nama: "Pengiriman", nilai: 2_500 },
  { nama: "Cupping dan Q-Grader", nilai: 1_500 },
  { nama: "Kemasan", nilai: 1_500 },
  { nama: "Susut dan cadangan", nilai: 1_500 },
  { nama: "Biaya dana", nilai: 1_000 },
  { nama: "Data kebun dan QR", nilai: 500 },
];

export function bahanBaku(hargaBeli = asumsi.hargaBeli) {
  const { rendemen, hargaAsalan } = asumsi;
  return hargaBeli / rendemen - ((1 - rendemen) / rendemen) * hargaAsalan;
}

export const cogsPerKg = (hargaBeli?: number) =>
  bahanBaku(hargaBeli) + biayaLain.reduce((t, b) => t + b.nilai, 0);

const tahun = [
  { volume: 5_000, opex: 60e6 },
  { volume: 15_000, opex: 120e6 },
  { volume: 25_000, opex: 192e6 },
];

export function proyeksi({ jual = asumsi.hargaJual, beli = asumsi.hargaBeli } = {}) {
  return tahun.map(({ volume, opex }) => {
    const omzet = volume * jual;
    const cogs = volume * cogsPerKg(beli);
    const labaKotor = omzet - cogs;
    const pajak = omzet * asumsi.pajak;
    const labaBersih = labaKotor - opex - asumsi.penyusutan - pajak;
    const bep = (opex + asumsi.penyusutan) / (jual * (1 - asumsi.pajak) - cogsPerKg(beli));
    return { volume, omzet, cogs, labaKotor, opex, pajak, labaBersih, bep, aman: 1 - bep / volume };
  });
}

export const labaKontainer = (fob: number) =>
  (fob * asumsi.kurs - asumsi.cogsEkspor) * asumsi.kontainerKg;

export function kebutuhanPasokan(kg: number) {
  const bahan = kg / asumsi.rendemen;
  const luas = bahan / asumsi.porsiPanen / asumsi.produktivitas;
  return { bahan, luas, petani: Math.ceil(luas / asumsi.lahanPetani) };
}

export const angka = (n: number, d = 0) =>
  new Intl.NumberFormat("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d })
    .format(n)
    .replace("-", "−");
export const rp = (n: number) => `Rp${angka(n)}`;
export const juta = (n: number, d = 1) => angka(n / 1e6, d);
