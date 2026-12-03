import { QuoteLink } from "./quote-link";
import styles from "./page.module.css";

export function QuoteBand({
  heading = "Vamos conversar sobre seu projeto?",
  body = "Envie as medidas aproximadas ou o projeto arquitetônico em PDF para receber uma análise técnica e um orçamento sob medida.",
  message,
  source = "quote_band",
}: {
  heading?: string;
  body?: string;
  message?: string;
  source?: string;
}) {
  return (
    <section className={`container ${styles.bandWrap}`}>
      <div className={styles.band}>
        <div>
          <h2>{heading}</h2>
          <p>{body}</p>
        </div>
        <QuoteLink variant="light" message={message} source={source} />
      </div>
    </section>
  );
}
