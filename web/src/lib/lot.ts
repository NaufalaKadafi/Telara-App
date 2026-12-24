import { asumsi } from "./bisnis";

export type Kebun = {
  kode: string;
  petani: string;
  lat: number;
  lon: number;
  luas: number;
  setoran: number;
};

export type Lot = {
  slug: string;
  kode: string;
  contoh: boolean;
  berat: number;
  karung: number;
  kadarAir: number;
  skor: number;
  rasa: string;
  kebun: Kebun[];
};

// DATA CONTOH. Ganti dengan lot asli setelah pilot berjalan.
export const lots: Lot[] = [
  {
    slug: "contoh-01",
    kode: "TLR-KPH-CONTOH-01",
    contoh: true,
    berat: 300,
    karung: 6,
    kadarAir: 11.8,
    skor: 82.25,
    rasa: "cokelat, kacang, gula aren",
    kebun: [
      { kode: "KB-A", petani: "Petani contoh A", lat: -3.612347, lon: 102.584213, luas: 1.2, setoran: 130 },
      { kode: "KB-B", petani: "Petani contoh B", lat: -3.618529, lon: 102.591876, luas: 0.8, setoran: 88 },
      { kode: "KB-C", petani: "Petani contoh C", lat: -3.624183, lon: 102.579641, luas: 1.5, setoran: 135 },
    ],
  },
];

export const contohLot = lots[0];
export const cariLot = (slug: string) => lots.find((l) => l.slug === slug);
export const titik = (n: number) => n.toFixed(6);
export const batasWajar = (k: Kebun) => k.luas * asumsi.produktivitas;

export function keGeoJSON(lot: Lot) {
  return {
    type: "FeatureCollection",
    features: lot.kebun.map((k) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [k.lon, k.lat] },
      properties: {
        ProducerName: k.petani,
        ProducerCountry: "ID",
        ProductionPlace: k.kode,
        Area: k.luas,
        lot: lot.kode,
        setoranKg: k.setoran,
        dataContoh: lot.contoh,
      },
    })),
  };
}

export function keCSV(lot: Lot) {
  const baris = lot.kebun.map((k) =>
    [lot.kode, k.kode, k.petani, titik(k.lat), titik(k.lon), k.luas, k.setoran, lot.contoh ? "ya" : "tidak"].join(","),
  );
  return ["kode_lot,kode_kebun,petani,lintang,bujur,luas_ha,setoran_kg,data_contoh", ...baris].join("\r\n") + "\r\n";
}
