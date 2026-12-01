import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer, Header } from "@/components/shell";
import { company } from "@/content/company";
import { isPublic } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: company.name, template: `%s | ${company.name}` },
  icons: { icon: "/icone.png" },
  ...(isPublic && company.officialUrl ? { metadataBase: new URL(company.officialUrl) } : {}),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
        <Header />
        <main id="conteudo" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
