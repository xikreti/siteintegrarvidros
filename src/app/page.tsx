import Link from "next/link";
import { ArchitecturePhoto } from "@/components/architecture-photo";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { QuoteBand } from "@/components/quote-band";
import { QuoteLink } from "@/components/quote-link";
import { company, formattedAddress } from "@/content/company";
import { featuredFaqs } from "@/content/faq";
import { serviceCategories, services } from "@/content/services";
import { buildFaqSchema, buildGraph, buildWebPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

const homeTitle = "Esquadrias de Alumínio em Divinópolis | Integrar Vidros";
const homeDescription =
  "Fabricação e instalação de esquadrias de alumínio, pele de vidro, portas em ACM e guarda-corpos. Soluções sob medida em Divinópolis/MG desde 2011.";

export const metadata = pageMetadata(homeTitle, homeDescription, "/", { absoluteTitle: true });

export default function Home() {
  const homeSchema = buildGraph([
    buildWebPageSchema({
      path: "/",
      name: homeTitle,
      description: homeDescription,
    }),
    buildFaqSchema(featuredFaqs),
  ]);

  return (
    <>
      <JsonLd data={homeSchema} />

      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className="eyebrow">Desde 2011 · Divinópolis e região</p>
            <h1>
              Esquadrias de alumínio de <em>alto padrão</em> em Divinópolis e região
            </h1>
            <p className={styles.intro}>
              Fabricamos e instalamos esquadrias de alumínio e vidros sob medida, integrando design, tecnologia e
              sofisticação a projetos residenciais e comerciais.
            </p>
            <div className={styles.actions}>
              <QuoteLink source="home_hero" />
              <Link href="/servicos/" className="button button--outline">
                Conheça nossas soluções
              </Link>
            </div>
          </div>
          <ArchitecturePhoto />
        </div>
      </section>

      <section className={styles.institutional} aria-labelledby="especialistas-mg">
        <div className={`container ${styles.institutionalGrid}`}>
          <div>
            <p className="eyebrow">Autoridade desde 2011</p>
            <h2 id="especialistas-mg" style={{ marginTop: "0.75rem" }}>
              Especialistas em vidros e esquadrias de alumínio em Minas Gerais
            </h2>
            <div className={styles.institutionalBody}>
              <p>
                A <strong>{company.name}</strong> é uma empresa especializada na fabricação, comercialização e
                instalação de esquadrias de alumínio e soluções arquitetônicas em vidro, localizada em Divinópolis,
                Minas Gerais.
              </p>
              <p>
                Desde {company.foundingYear}, desenvolvemos projetos personalizados para residências, edifícios e
                estabelecimentos comerciais, atendendo clientes, arquitetos, engenheiros e construtoras.
              </p>
              <p>
                Nosso portfólio inclui esquadrias de alumínio de alto padrão, portas e janelas sob medida, persianas
                integradas, pele de vidro, fachadas Structural Glazing, portas em ACM e guarda-corpos em vidro.
              </p>
              <p>
                Unimos experiência, conhecimento técnico, design e funcionalidade para oferecer soluções que valorizam
                cada projeto arquitetônico.
              </p>
            </div>
          </div>

          <aside className={styles.factsCard} aria-label="Dados institucionais verificados">
            <h3>Dados institucionais</h3>
            <dl className={styles.factsList}>
              <div>
                <dt>Atuação</dt>
                <dd>Desde 31 de outubro de 2011</dd>
              </div>
              <div>
                <dt>Sede</dt>
                <dd>{formattedAddress()}</dd>
              </div>
              <div>
                <dt>Telefone comercial</dt>
                <dd>
                  <a href={company.phoneHref}>{company.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt>CNPJ</dt>
                <dd>{company.cnpj}</dd>
              </div>
              <div>
                <dt>Público atendido</dt>
                <dd>Residências, edifícios, comércios, arquitetos, engenheiros e construtoras</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className={`container ${styles.solutions}`} aria-labelledby="solucoes">
        <div className={styles.sectionIntro}>
          <h2 id="solucoes">
            Soluções sob medida para
            <br /> o seu projeto.
          </h2>
          <p>
            Conheça nossas duas frentes de atuação e explore cada solução técnica em esquadrias de alumínio e vidros
            arquitetônicos.
          </p>
          <p style={{ marginTop: "1.1rem" }}>
            <Link href="/servicos/" className={styles.cardLink}>
              Ver todas as soluções
            </Link>
          </p>
        </div>
        <div>
          <div className={styles.cards}>
            {serviceCategories.map(({ id, title, description }) => (
              <Link key={id} href={`/servicos/#${id}`} className={styles.card}>
                <span className={styles.icon}>
                  <Icon name={id === "vidros" ? "glass" : "frame"} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span className={styles.cardLink}>
                  Saiba mais<span className="sr-only"> sobre {title.toLowerCase()}</span>
                </span>
              </Link>
            ))}
          </div>

          <div className={styles.serviceCards} aria-label="Principais produtos e serviços">
            {services.map((service) => (
              <Link key={service.slug} href={`/servicos/${service.slug}/`} className={styles.card}>
                <div>
                  <h3>{service.shortTitle}</h3>
                  <p>{service.summary}</p>
                </div>
                <span className={styles.cardLink}>
                  Ver detalhes<span className="sr-only"> de {service.shortTitle}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`container ${styles.faqSection}`} aria-labelledby="faq-home">
        <p className="eyebrow">Perguntas frequentes</p>
        <h2 id="faq-home" style={{ marginTop: "0.75rem" }}>
          Dúvidas comuns sobre vidros e esquadrias sob medida
        </h2>
        <div className={styles.faqList}>
          {featuredFaqs.map((item) => (
            <details key={item.id} className={styles.faqItem}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          <Link href="/perguntas-frequentes/" className={styles.cardLink}>
            Ver todas as 18 perguntas frequentes
          </Link>
        </p>
      </section>

      <QuoteBand source="home_quote_band" />
    </>
  );
}
