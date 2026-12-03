import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/shell";
import { MobileAppChrome } from "@/components/mobile-app-chrome";
import styles from "@/components/page.module.css";
import { company } from "@/content/company";
import { BRAND_MEDIA } from "@/content/media";
import { serviceNavigation } from "@/content/services";
import { siteFontVariables } from "@/lib/site-fonts";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#06454d",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: `Página não encontrada | ${company.shortName}`,
  robots: { index: false, follow: false },
  icons: {
    icon: BRAND_MEDIA.icon.src,
    apple: BRAND_MEDIA.icon.src,
  },
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={siteFontVariables}>
      <body>
        <a className="skip-link" href="#conteudo">
          Ir para o conteúdo
        </a>
        <Header />
        <main id="conteudo" tabIndex={-1}>
          <section className={styles.pageHero}>
            <div className="container">
              <p className="eyebrow">Erro 404</p>
              <h1>Página não encontrada</h1>
              <p className={styles.intro}>
                O endereço acessado não existe ou foi movido. Navegue para a página inicial, conheça nossas soluções em
                vidros e esquadrias ou fale com nossa equipe.
              </p>
              <div className={styles.actions}>
                <Link className="button button--primary" href="/">
                  Voltar ao início
                </Link>
                <Link className="button button--outline" href="/servicos/">
                  Ver soluções
                </Link>
                <Link className="button button--outline" href="/contato/">
                  Contato
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <MobileAppChrome serviceLinks={serviceNavigation} />
      </body>
    </html>
  );
}
