import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AnalyticsScripts } from "@/components/analytics-scripts";
import { BackToTop } from "@/components/back-to-top";
import { JsonLd } from "@/components/json-ld";
import { MobileAppChrome } from "@/components/mobile-app-chrome";
import { PageMotion } from "@/components/page-motion";
import { Footer, Header } from "@/components/shell";
import { company } from "@/content/company";
import { BRAND_MEDIA } from "@/content/media";
import { serviceNavigation } from "@/content/services";
import { buildGlobalGraph } from "@/lib/schema";
import { siteFontVariables } from "@/lib/site-fonts";
import "../globals.css";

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

export default function SiteRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={siteFontVariables}>
      <body>
        <JsonLd data={buildGlobalGraph()} />
        <AnalyticsScripts />
        <a className="skip-link" href="#conteudo">
          Ir para o conteúdo
        </a>
        <Header />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <BackToTop />
        <PageMotion />
        <MobileAppChrome serviceLinks={serviceNavigation} />
      </body>
    </html>
  );
}
