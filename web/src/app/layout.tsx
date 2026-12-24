import type { Metadata, Viewport } from "next";
import { DM_Sans, Lora } from "next/font/google";
import { SiteFooter } from "@/components/telara/site-footer";
import { SiteHeader } from "@/components/telara/site-header";
import { site } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const lora = Lora({ variable: "--font-lora", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: { default: "Telara: setiap biji punya asal", template: "%s | Telara" },
  description:
    "Green bean Fine Robusta Kepahiang per lot terpisah, lengkap dengan paspor QR yang menunjukkan kebun, mutu, dan hasil cek hutannya.",
};

export const viewport: Viewport = { themeColor: "#3B2314" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${dmSans.variable} ${lora.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#isi"
          className="sr-only z-50 bg-card px-4 py-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Langsung ke isi
        </a>
        <SiteHeader />
        <main id="isi" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
