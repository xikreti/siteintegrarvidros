import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialHero } from "@/components/editorial-hero";
import { JsonLd } from "@/components/json-ld";
import { QuoteBand } from "@/components/quote-band";
import { QuoteLink } from "@/components/quote-link";
import { ServiceCard } from "@/components/service-card";
import { HOME_MEDIA, SERVICE_MEDIA } from "@/content/media";
import { aluminumLines, getRelatedServices, getServiceBySlug, services } from "@/content/services";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGraph,
  buildServiceSchema,
  buildWebPageSchema,
} from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import editorial from "@/components/editorial.module.css";
import styles from "@/components/page.module.css";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const media = SERVICE_MEDIA[service.slug as keyof typeof SERVICE_MEDIA];
  return pageMetadata(
    service.metaTitle,
    service.metaDescription,
    `/servicos/${service.slug}/`,
    media
      ? {
          ogImage: media.src,
          ogImageWidth: media.width,
          ogImageHeight: media.height,
          ogImageAlt: media.alt,
        }
      : undefined
  );
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = getRelatedServices(service.relatedSlugs);
  const media = SERVICE_MEDIA[service.slug as keyof typeof SERVICE_MEDIA];
  const specifications = [
    { title: "Principais benefícios", items: service.benefits },
    { title: "Aplicações arquitetônicas", items: service.applications },
    { title: "Características técnicas", items: service.technicalFeatures },
    { title: "Opções de personalização", items: service.customizationOptions },
  ];
  const path = `/servicos/${service.slug}/`;
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Serviços", path: "/servicos/" },
    { name: service.shortTitle, path },
  ] as const;

  const schema = buildGraph([
    buildWebPageSchema({
      path,
      name: service.metaTitle,
      description: service.metaDescription,
      primaryImage: media,
    }),
    buildBreadcrumbSchema(breadcrumbs),
    buildServiceSchema(service),
    ...(service.faqs.length ? [buildFaqSchema(service.faqs)] : []),
  ]);

  return (
    <>
      <JsonLd data={schema} />

      <EditorialHero
        items={breadcrumbs}
        label={service.category === "esquadrias" ? "Esquadrias de alumínio" : "Vidros arquitetônicos"}
        title={service.h1}
        description={service.summary}
        media={media ?? HOME_MEDIA.introBanner}
      >
        <QuoteLink variant="light" message={service.whatsappMessage} source={`service_hero_${service.slug}`} />
        <Link href="/servicos/" className="button button--outline">
          Ver todas as soluções
        </Link>
      </EditorialHero>

      <section className={editorial.section} aria-labelledby="sobre-solucao">
        <div className={`container ${editorial.overview}`}>
          <div data-reveal>
            <h2 id="sobre-solucao" className={editorial.sectionTitle}>Sobre <em>a solução</em></h2>
            <p className={editorial.sectionIntro}>{service.description}</p>
          </div>
          <section className={editorial.lines} data-reveal="second" aria-labelledby="linhas-aluminio">
            <h2 id="linhas-aluminio">Linhas de alumínio no projeto</h2>
            <p>Avaliamos as linhas de acordo com as esquadrias previstas para a obra.</p>
            <ul className={editorial.lineNames}>
              {aluminumLines.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <p>{service.lineContext}</p>
          </section>
        </div>
      </section>

      <section className={`${editorial.section} ${editorial.technical}`} aria-labelledby="caracteristicas-projeto">
        <div className="container">
          <div className={editorial.sectionHeader} data-reveal>
            <h2 id="caracteristicas-projeto" className={editorial.sectionTitle}>Características <em>do projeto</em></h2>
          </div>
          <div className={editorial.specifications}>
            {specifications.map(({ title, items }, index) => (
              <article key={title} className={editorial.specification} data-reveal={index % 2 === 0 ? "first" : "second"}>
                <h3>{title}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className={`${editorial.section} ${editorial.faq}`} aria-labelledby="faq-servico">
          <div className={`container ${editorial.faqGrid}`}>
            <h2 id="faq-servico" className={editorial.sectionTitle} data-reveal>Perguntas <em>frequentes</em></h2>
            <div className={styles.faqList} data-reveal="second">
              {service.faqs.map((faq, index) => (
                <details key={faq.question} className={styles.faqItem} open={index === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className={editorial.section} aria-labelledby="servicos-relacionados">
          <div className="container">
            <div className={editorial.sectionHeader} data-reveal>
              <h2 id="servicos-relacionados" className={editorial.sectionTitle}>Soluções <em>relacionadas</em></h2>
            </div>
            <div className={editorial.cards}>
              {related.map((item) => (
                <ServiceCard key={item.slug} service={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <QuoteBand
        heading={`Quer orçar ${service.shortTitle.toLowerCase()} para sua obra?`}
        body="Compartilhe a cidade, as medidas aproximadas ou o projeto em PDF para receber um atendimento técnico."
        message={service.whatsappMessage}
        source={`service_band_${service.slug}`}
      />
    </>
  );
}
