import Link from "next/link";
import styles from "@/components/page.module.css";

export default function NotFound() {
  return (
    <section className={styles.pageHero}>
      <div className="container">
        <p className="eyebrow">Erro 404</p>
        <h1>Página não encontrada</h1>
        <p className={styles.intro}>Volte à página inicial para encontrar os serviços e o contato da Integrar.</p>
        <Link className="button button--primary" href="/">Voltar ao início</Link>
      </div>
    </section>
  );
}
