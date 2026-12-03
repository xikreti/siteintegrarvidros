import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { QuoteBand } from "@/components/quote-band";
import { serviceCategories, services } from "@/content/services";
import { buildBreadcrumbSchema, buildGraph, buildWebPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

const title = "Soluções em Vidros e Esquadrias de Alumínio";
const description =
  "Conheça as soluções sob medida da Integrar em Divinópolis/MG: esquadrias de alumínio, portas e janelas, persianas integradas, pele de vidro, portas em ACM e guarda-corpos.";

export const metadata = pageMetadata(title, description, "/servicos/");

const breadcrumbs = [
  { name: "Início", path: "/" },
  { name: "Serviços", path: "/servicos/" },
] as const;

export default function Services() {
  const schema = buildGraph([
    buildWebPageSchema({ path: "/servicos/", name: title, description, type: "CollectionPage" }),
    buildBreadcrumbSchema(breadcrumbs),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <section className={styles.pageHero}>
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow">Soluções sob medida</p>
          <h1>Vidros e esquadrias de alumínio de alto padrão</h1>
          <p className={styles.intro}>
            Fabricação própria e instalação especializada para residências, edifícios e obras comerciais em Divinópolis
            e Minas Gerais.
          </p>
        </div>
      </section>

      <section aria-label="Categorias principais" className={`container ${styles.contentSection}`}>
        <div className={styles.detailGrid}>
          {serviceCategories.map(({ id, title: catTitle, detail }) => (
            <article className={styles.detailCard} key={id} id={id}>
              <span className={styles.icon}>
                <Icon name={id === "vidros" ? "glass" : "frame"} />
              </span>
              <h2>{catTitle}</h2>
              <p>{detail}</p>
            </article>
          ))}
        </div>

        <section className={styles.serviceList} aria-labelledby="lista-servicos">
          <h2 id="lista-servicos">Produtos e serviços especializados</h2>
          <div className={styles.serviceCards}>
            {services.map((service) => (
              <Link key={service.slug} href={`/servicos/${service.slug}/`} className={styles.card}>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                </div>
                <span className={styles.cardLink}>
                  Conhecer solução<span className="sr-only"> {service.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </section>

      <QuoteBand source="services_hub" />
    </>
  );
}
