import { Icon } from "@/components/icons";
import { QuoteBand } from "@/components/quote-band";
import { serviceCategories, services } from "@/content/services";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

export const metadata = pageMetadata("Serviços", "Conheça as soluções em vidros e esquadrias da Integrar.", "/servicos/");

export default function Services() {
  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <p className="eyebrow">Serviços</p>
          <h1>Vidros e esquadrias</h1>
          <p className={styles.intro}>As duas áreas de atuação da Integrar, da entrada de luz ao modo como você se move entre os ambientes.</p>
        </div>
      </section>
      <section aria-label="Soluções" className={`container ${styles.contentSection}`}>
        <div className={styles.detailGrid}>
          {serviceCategories.map(({ id, title, detail }) => (
            <article className={styles.detailCard} key={id} id={id}>
              <span className={styles.icon}><Icon name={id === "vidros" ? "glass" : "frame"} /></span>
              <h2>{title}</h2><p>{detail}</p>
            </article>
          ))}
        </div>
        {services.length > 0 && <section className={styles.serviceList} aria-labelledby="lista-servicos">
          <h2 id="lista-servicos">Serviços disponíveis</h2>
          <ul>{services.map(({ id, title, description }) => <li key={id}><h3>{title}</h3><p>{description}</p></li>)}</ul>
        </section>}
      </section>
      <QuoteBand />
    </>
  );
}
