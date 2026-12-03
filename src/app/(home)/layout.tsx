import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AnalyticsScripts } from "@/components/analytics-scripts";
import { JsonLd } from "@/components/json-ld";
import { MobileAppChrome } from "@/components/mobile-app-chrome";
import { company } from "@/content/company";
import { BRAND_MEDIA } from "@/content/media";
import { serviceNavigation } from "@/content/services";
import { buildGlobalGraph } from "@/lib/schema";
import { siteFontVariables } from "@/lib/site-fonts";
import "./home.css";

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
    <html lang="pt-BR" className={siteFontVariables}>
      <body className="m-0 bg-[#f5f5f2] text-[#090b0c] antialiased selection:bg-[#06454d] selection:text-white">
        <JsonLd data={buildGlobalGraph()} />
        <AnalyticsScripts />
        {children}
        <MobileAppChrome serviceLinks={serviceNavigation} />
      </body>
    </html>
  );
}
