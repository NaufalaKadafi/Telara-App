import { cariLot, keCSV, lots } from "@/lib/lot";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => lots.map((l) => ({ kode: l.slug }));

export async function GET(_: Request, { params }: RouteContext<"/paspor/[kode]/lokasi.csv">) {
  const lot = cariLot((await params).kode);
  if (!lot) return new Response("Lot tidak ditemukan", { status: 404 });
  return new Response(keCSV(lot), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${lot.kode}.csv"`,
    },
  });
}
