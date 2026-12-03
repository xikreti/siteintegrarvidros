import { Breadcrumbs } from "@/components/breadcrumbs";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { QuoteForm } from "@/components/quote-form";
import { QuoteLink } from "@/components/quote-link";
import { company, formattedAddress, whatsappLink } from "@/content/company";
import { buildBreadcrumbSchema, buildGraph, buildWebPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

const title = "Contato e Orçamento em Divinópolis/MG";
const description =
  "Solicite um orçamento de esquadrias de alumínio, pele de vidro, portas em ACM e guarda-corpos com a Integrar Vidros em Divinópolis/MG. Telefone: (37) 3214-3574.";

export const metadata = pageMetadata(title, description, "/contato/");

const breadcrumbs = [
  { name: "Início", path: "/" },
  { name: "Contato", path: "/contato/" },
] as const;

export default function Contact() {
  const schema = buildGraph([
    buildWebPageSchema({ path: "/contato/", name: title, description, type: "ContactPage" }),
    buildBreadcrumbSchema(breadcrumbs),
  ]);

  return (
    <>
      <JsonLd data={schema} />

      <section className={styles.pageHero}>
        <div className="container" data-page-enter>
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow">Contato e orçamento · {company.primaryCity}</p>
          <h1>Conte sobre <em>seu projeto</em></h1>
          <p className={styles.intro}>
            Atendemos clientes finais, arquitetos, engenheiros e construtoras. Informe a cidade da obra, as soluções
            desejadas e, se já possuir, envie seu projeto arquitetônico em PDF ou fotos dos vãos.
          </p>
          <a href="#form-orcamento-titulo" className="button button--primary">Preencher pedido de orçamento</a>
        </div>
      </section>

      <div className={`container ${styles.contentSection} ${styles.contactLayout}`}>
        <section aria-label="Canais de atendimento" className={styles.contactChannels}>
          <article className={styles.detailCard} data-reveal>
            <span className={styles.icon}>
              <Icon name="phone" />
            </span>
            <h2>Telefone comercial</h2>
            <p>Atendimento direto com nossa equipe técnica e comercial em Divinópolis/MG.</p>
            <a className={styles.cardLink} href={company.phoneHref}>
              {company.phoneDisplay}
            </a>
          </article>

          <article className={styles.detailCard} data-reveal>
            <span className={styles.icon}>
              <Icon name="pin" />
            </span>
            <h2>Endereço e localização</h2>
            <p>{formattedAddress()}</p>
            <a className={styles.cardLink} href={company.googleMapsUrl} target="_blank" rel="noopener noreferrer">
              Abrir rota no Google Maps
            </a>
          </article>

          {whatsappLink(company.whatsapp) && (
            <article className={styles.detailCard} data-reveal>
              <span className={styles.icon}>
                <Icon name="chat" />
              </span>
              <h2>WhatsApp</h2>
              <p>Converse diretamente com nossa equipe comercial para agilizar seu orçamento.</p>
              <QuoteLink source="contact_card" />
            </article>
          )}

          {company.email && (
            <article className={styles.detailCard} data-reveal>
              <span className={styles.icon}>
                <Icon name="mail" />
              </span>
              <h2>E-mail</h2>
              <a className={styles.email} href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </article>
          )}

          <article className={styles.detailCard} data-reveal>
            <span className={styles.icon}>
              <Icon name="shield" />
            </span>
            <h2>Área de atendimento</h2>
            <p>
              Sede em {company.primaryCity}, com atendimento a projetos residenciais e comerciais em Divinópolis e
              cidades da região em Minas Gerais conforme escopo e viabilidade logística.
            </p>
          </article>
        </section>

        <section className={styles.contactFormPanel} data-reveal="second" aria-labelledby="form-orcamento-titulo">
          <h2 id="form-orcamento-titulo">
            Solicitar orçamento sob medida
          </h2>
          <QuoteForm />
        </section>
      </div>
    </>
  );
}
