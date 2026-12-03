import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AnalyticsScripts } from "@/components/analytics-scripts";
import { JsonLd } from "@/components/json-ld";
import { Footer, Header } from "@/components/shell";
import { company } from "@/content/company";
import { buildGlobalGraph } from "@/lib/schema";
import "../globals.css";

export const viewport: Viewport = {
  themeColor: "#06454d",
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
    icon: "/icone.png",
    apple: "/icone.png",
  },
};

export default function SiteRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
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
      </body>
    </html>
  );
}
