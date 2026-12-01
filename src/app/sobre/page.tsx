import Image from "next/image";
import { QuoteBand } from "@/components/quote-band";
import { company } from "@/content/company";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

export const metadata = pageMetadata("Sobre", "Conheça a Integrar Vidros e Esquadrias.", "/sobre/");

export default function About() {
  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <p className="eyebrow">Sobre a Integrar</p>
          <h1>{company.name}</h1>
        </div>
      </section>
      <section className={`container ${styles.contentSection} ${styles.about}`}>
        <div>
          <h2>Vidros e esquadrias fazem parte de como você vive o espaço.</h2>
          <p>A Integrar atua com vidros e esquadrias. Esses elementos ajudam a definir como a luz entra, onde os ambientes se encontram e como as aberturas fazem parte da fachada.</p>
          <p>Ao solicitar um orçamento, conte o que pretende fazer e, se tiver, compartilhe as medidas e fotos do local.</p>
        </div>
        <div className={styles.brandPanel}><Image src="/marca.png" width={260} height={187} alt="" /></div>
      </section>
      <QuoteBand />
    </>
  );
}
