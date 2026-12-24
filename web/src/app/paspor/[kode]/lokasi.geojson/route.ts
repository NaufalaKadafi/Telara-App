import { cariLot, keGeoJSON, lots } from "@/lib/lot";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => lots.map((l) => ({ kode: l.slug }));

export async function GET(_: Request, { params }: RouteContext<"/paspor/[kode]/lokasi.geojson">) {
  const lot = cariLot((await params).kode);
  if (!lot) return new Response("Lot tidak ditemukan", { status: 404 });
  return new Response(JSON.stringify(keGeoJSON(lot), null, 2), {
    headers: {
      "Content-Type": "application/geo+json",
      "Content-Disposition": `attachment; filename="${lot.kode}.geojson"`,
    },
  });
}
