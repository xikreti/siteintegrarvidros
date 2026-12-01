import { QuoteLink } from "./quote-link";
import styles from "./page.module.css";

export function QuoteBand() {
  return (
    <section className={`container ${styles.bandWrap}`}>
      <div className={styles.band}>
        <div><h2>Vamos conversar sobre seu projeto?</h2><p>Conte o que você precisa para começar a planejar seu orçamento.</p></div>
        <QuoteLink variant="light" />
      </div>
    </section>
  );
}
