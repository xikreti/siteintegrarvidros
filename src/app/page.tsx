import Link from "next/link";
import { ArchitecturePhoto } from "@/components/architecture-photo";
import { Icon } from "@/components/icons";
import { QuoteBand } from "@/components/quote-band";
import { QuoteLink } from "@/components/quote-link";
import { company } from "@/content/company";
import { serviceCategories } from "@/content/services";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

const description = "Conheça a Integrar Vidros e Esquadrias e converse sobre as soluções para o seu projeto.";

export const metadata = pageMetadata(company.name, description, "/");

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className="eyebrow">Vidros e esquadrias</p>
            <h1>Mais luz. <br />Mais conexão <br className={styles.wideBreak} />com <em>o espaço.</em></h1>
            <p className={styles.intro}>Vidros e esquadrias que valorizam a luz natural e aproximam os ambientes.</p>
            <div className={styles.actions}>
              <QuoteLink />
              <Link href="/servicos/" className="button button--outline">Conhecer serviços</Link>
            </div>
          </div>
          <ArchitecturePhoto />
        </div>
      </section>
      <section className={`container ${styles.solutions}`} aria-labelledby="solucoes">
        <div className={styles.sectionIntro}>
          <h2 id="solucoes">Soluções para<br /> o seu projeto.</h2>
          <p>Conheça as duas áreas de atuação da Integrar e veja como elas se complementam no mesmo ambiente.</p>
        </div>
        <div className={styles.cards}>
          {serviceCategories.map(({ id, title, description }) => (
            <Link key={id} href={`/servicos/#${id}`} className={styles.card}>
              <span className={styles.icon}><Icon name={id === "vidros" ? "glass" : "frame"} /></span>
              <div><h3>{title}</h3><p>{description}</p></div>
              <span className={styles.cardLink}>Saiba mais<span className="sr-only"> sobre {title.toLowerCase()}</span></span>
            </Link>
          ))}
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
