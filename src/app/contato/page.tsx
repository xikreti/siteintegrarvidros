import { Icon } from "@/components/icons";
import { QuoteLink } from "@/components/quote-link";
import { company, whatsappLink } from "@/content/company";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

export const metadata = pageMetadata("Contato", "Entre em contato com a Integrar Vidros e Esquadrias para falar sobre seu projeto.", "/contato/");

export default function Contact() {
  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <p className="eyebrow">Contato</p>
          <h1>Conte sobre seu projeto.</h1>
          <p className={styles.intro}>Para pedir um orçamento, informe o que você precisa e em qual cidade será o projeto. Se tiver medidas ou fotos do espaço, inclua na conversa.</p>
        </div>
      </section>
      <section aria-label="Canais de contato" className={`container ${styles.contentSection}`}>
        <div className={styles.detailGrid}>
          <article className={styles.detailCard}>
            <span className={styles.icon}><Icon name="chat" /></span>
            <h2>WhatsApp</h2>
            {whatsappLink(company.whatsapp) ? <QuoteLink /> : <p>O número comercial será disponibilizado no lançamento do site.</p>}
          </article>
          {company.serviceArea && <article className={styles.detailCard}>
            <span className={styles.icon}><Icon name="pin" /></span>
            <h2>Região atendida</h2>
            <p>{company.serviceArea}</p>
          </article>}
          {company.email && <article className={styles.detailCard}>
            <span className={styles.icon}><Icon name="mail" /></span>
            <h2>E-mail</h2>
            <a className={styles.email} href={`mailto:${company.email}`}>{company.email}</a>
          </article>}
        </div>
      </section>
    </>
  );
}
