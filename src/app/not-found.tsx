import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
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
  );
}
