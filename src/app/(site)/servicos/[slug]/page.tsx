import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { QuoteBand } from "@/components/quote-band";
import { QuoteLink } from "@/components/quote-link";
import { SERVICE_MEDIA } from "@/content/media";
import { getRelatedServices, getServiceBySlug, services } from "@/content/services";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGraph,
  buildServiceSchema,
  buildWebPageSchema,
} from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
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
      primaryImage: SERVICE_MEDIA[service.slug as keyof typeof SERVICE_MEDIA],
    }),
    buildBreadcrumbSchema(breadcrumbs),
    buildServiceSchema(service),
    ...(service.faqs.length ? [buildFaqSchema(service.faqs)] : []),
  ]);

  return (
    <>
      <JsonLd data={schema} />

      <section className={styles.pageHero}>
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow">
            {service.category === "esquadrias" ? "Esquadrias de alumínio" : "Vidros arquitetônicos"}
          </p>
          <h1>{service.h1}</h1>
          <p className={styles.intro}>{service.summary}</p>
          <div className={styles.actions}>
            <QuoteLink
              label="Solicitar orçamento"
              message={service.whatsappMessage}
              source={`service_hero_${service.slug}`}
            />
            <Link href="/servicos/" className="button button--outline">
              Ver todas as soluções
            </Link>
          </div>
        </div>
      </section>

      <section className={`container ${styles.contentSection}`}>
        <div className={styles.prose}>
          <h2>Sobre a solução</h2>
          <p>{service.description}</p>
        </div>

        <div className={styles.featureGrid}>
          <article className={styles.featureBox}>
            <h2>Principais benefícios</h2>
            <ul className={styles.bulletList}>
              {service.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className={styles.featureBox}>
            <h2>Aplicações arquitetônicas</h2>
            <ul className={styles.bulletList}>
              {service.applications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className={styles.featureBox}>
            <h2>Características técnicas</h2>
            <ul className={styles.bulletList}>
              {service.technicalFeatures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className={styles.featureBox}>
            <h2>Opções de personalização</h2>
            <ul className={styles.bulletList}>
              {service.customizationOptions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        {service.faqs.length > 0 && (
          <section className={styles.faqSection} aria-labelledby="faq-servico">
            <h2 id="faq-servico">Perguntas frequentes sobre {service.shortTitle.toLowerCase()}</h2>
            <div className={styles.faqList}>
              {service.faqs.map((faq) => (
                <details key={faq.question} className={styles.faqItem} open>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className={styles.serviceList} aria-labelledby="servicos-relacionados">
            <h2 id="servicos-relacionados">Soluções relacionadas</h2>
            <div className={styles.serviceCards}>
              {related.map((item) => (
                <Link key={item.slug} href={`/servicos/${item.slug}/`} className={styles.card}>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </div>
                  <span className={styles.cardLink}>Ver solução</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </section>

      <QuoteBand
        heading={`Quer orçar ${service.shortTitle.toLowerCase()} para sua obra?`}
        body="Compartilhe a cidade, as medidas aproximadas ou o projeto em PDF para receber um atendimento técnico."
        message={service.whatsappMessage}
        source={`service_band_${service.slug}`}
      />
    </>
  );
}
