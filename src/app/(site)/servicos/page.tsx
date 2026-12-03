import { EditorialHero } from "@/components/editorial-hero";
import { JsonLd } from "@/components/json-ld";
import { QuoteBand } from "@/components/quote-band";
import { ServiceCard } from "@/components/service-card";
import { HOME_MEDIA } from "@/content/media";
import { serviceCategories, services } from "@/content/services";
import { buildBreadcrumbSchema, buildGraph, buildWebPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/editorial.module.css";

const title = "Soluções em Vidros e Esquadrias de Alumínio";
const description =
  "Conheça as soluções sob medida da Integrar em Divinópolis/MG: esquadrias de alumínio, portas e janelas, persianas integradas, pele de vidro, portas em ACM e guarda-corpos.";

const media = HOME_MEDIA.placesGrandesVaos;
export const metadata = pageMetadata(title, description, "/servicos/", {
  ogImage: media.src,
  ogImageWidth: media.width,
  ogImageHeight: media.height,
  ogImageAlt: media.alt,
});

const breadcrumbs = [
  { name: "Início", path: "/" },
  { name: "Serviços", path: "/servicos/" },
] as const;

export default function Services() {
  const schema = buildGraph([
    buildWebPageSchema({ path: "/servicos/", name: title, description, type: "CollectionPage", primaryImage: media }),
    buildBreadcrumbSchema(breadcrumbs),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <EditorialHero
        items={breadcrumbs}
        label="Soluções sob medida"
        title={<>Vidros e esquadrias de alumínio <em>de alto padrão</em></>}
        description="Fabricação própria e instalação especializada para residências, edifícios e obras comerciais em Divinópolis e Minas Gerais."
        media={media}
      >
        {serviceCategories.map(({ id, title: category }) => (
          <a key={id} href={`#${id}`} className="button button--outline">{category}</a>
        ))}
      </EditorialHero>

      <div id="lista-servicos" className={`container ${styles.section} ${styles.catalogue}`}>
        {serviceCategories.map(({ id, title: category, detail }) => (
          <section key={id} id={id} className={styles.category} aria-labelledby={`titulo-${id}`}>
            <div className={styles.sectionHeader} data-reveal>
              <h2 className={styles.sectionTitle} id={`titulo-${id}`}>{category}</h2>
              <p className={styles.sectionIntro}>{detail}</p>
            </div>
            <div className={styles.cards}>
              {services.filter((service) => service.category === id).map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <QuoteBand source="services_hub" />
    </>
  );
}
