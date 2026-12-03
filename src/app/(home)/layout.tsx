import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { AnalyticsScripts } from "@/components/analytics-scripts";
import { JsonLd } from "@/components/json-ld";
import { MobileAppChrome } from "@/components/mobile-app-chrome";
import { company } from "@/content/company";
import { BRAND_MEDIA } from "@/content/media";
import { buildGlobalGraph } from "@/lib/schema";
import "./home.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#06454d",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(company.officialUrl),
  title: {
    default: "Esquadrias de Alumínio em Divinópolis | Integrar Vidros",
    template: `%s | ${company.shortName}`,
  },
  description:
    "Fabricação e instalação de esquadrias de alumínio, pele de vidro, portas em ACM e guarda-corpos. Soluções sob medida em Divinópolis/MG desde 2011.",
  icons: {
    icon: BRAND_MEDIA.icon.src,
    apple: BRAND_MEDIA.icon.src,
  },
};

export default function HomeRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${dmSans.variable} ${instrumentSerif.variable} ${fraunces.variable}`}>
      <body className="m-0 bg-[#f5f5f2] text-[#090b0c] antialiased selection:bg-[#06454d] selection:text-white">
        <JsonLd data={buildGlobalGraph()} />
        <AnalyticsScripts />
        {children}
        <MobileAppChrome />
      </body>
    </html>
  );
}
