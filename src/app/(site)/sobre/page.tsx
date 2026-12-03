import Image from "next/image";
import Link from "next/link";
import { EditorialHero } from "@/components/editorial-hero";
import { JsonLd } from "@/components/json-ld";
import { QuoteBand } from "@/components/quote-band";
import { company, formattedAddress } from "@/content/company";
import { BRAND_MEDIA, HOME_MEDIA } from "@/content/media";
import { buildBreadcrumbSchema, buildGraph, buildWebPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

const title = "Sobre a Integrar Vidros e Esquadrias";
const description =
  "Conheça a história da Integrar Vidros e Esquadrias em Divinópolis/MG. Desde 2011 fabricando e instalando esquadrias de alumínio sob medida e soluções em vidro.";

export const metadata = pageMetadata(title, description, "/sobre/");

const breadcrumbs = [
  { name: "Início", path: "/" },
  { name: "Sobre", path: "/sobre/" },
] as const;

export default function About() {
  const schema = buildGraph([
    buildWebPageSchema({ path: "/sobre/", name: title, description, type: "AboutPage" }),
    buildBreadcrumbSchema(breadcrumbs),
  ]);

  return (
    <>
      <JsonLd data={schema} />

      <EditorialHero
        items={breadcrumbs}
        label="Divinópolis/MG · Desde 2011"
        title={company.name}
        description={`${company.positioning}. ${company.mainActivity} em ${company.primaryCity} e Minas Gerais.`}
        media={HOME_MEDIA.introBanner}
      />

      <section className={`container ${styles.contentSection} ${styles.about}`}>
        <div data-reveal>
          <h2>Mais de uma década integrando <em>vidro, alumínio e arquitetura</em></h2>
          <p>
            Fundada em <strong>31 de outubro de 2011</strong>, a <strong>{company.legalName}</strong> atua na
            fabricação, comercialização e instalação de soluções arquitetônicas em vidro e alumínio para obras
            residenciais, edifícios e estabelecimentos comerciais.
          </p>
          <p>
            Nossa sede em Divinópolis/MG concentra o atendimento técnico, a fabricação sob medida e o planejamento de
            instalação, trabalhando lado a lado com proprietários, arquitetos, engenheiros e construtoras.
          </p>
          <p>
            Cada projeto parte da leitura dos vãos, da orientação solar, da ventilação e da linguagem arquitetônica —
            garantindo escolha precisa de perfis, ferragens, persianas integradas e vidros de segurança.
          </p>

          <div className={styles.actions}>
            <Link href="/servicos/" className="button button--primary">
              Conhecer soluções
            </Link>
            <Link href="/contato/" className="button button--outline">
              Falar com a equipe
            </Link>
          </div>
        </div>

        <aside className={styles.factsCard} data-reveal="second" aria-label="Informações oficiais da empresa">
          <div className={styles.brandPanel} style={{ marginBottom: "1.25rem", minHeight: "10rem" }}>
            <Image src={BRAND_MEDIA.logo.src} width={200} height={144} alt={BRAND_MEDIA.logo.alt} />
          </div>
          <h3>Identificação institucional</h3>
          <dl className={styles.factsList}>
            <div>
              <dt>Razão social</dt>
              <dd>{company.legalName}</dd>
            </div>
            <div>
              <dt>CNPJ</dt>
              <dd>{company.cnpj}</dd>
            </div>
            <div>
              <dt>Fundação</dt>
              <dd>31/10/2011</dd>
            </div>
            <div>
              <dt>Endereço</dt>
              <dd>{formattedAddress()}</dd>
            </div>
            <div>
              <dt>Telefone comercial</dt>
              <dd>
                <a href={company.phoneHref}>{company.phoneDisplay}</a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <QuoteBand source="about_page" />
    </>
  );
}
