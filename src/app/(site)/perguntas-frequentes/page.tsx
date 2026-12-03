import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { QuoteBand } from "@/components/quote-band";
import { faqs } from "@/content/faq";
import { buildBreadcrumbSchema, buildFaqSchema, buildGraph, buildWebPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

const title = "Perguntas Frequentes sobre Vidros e Esquadrias";
const description =
  "Tire suas dúvidas sobre esquadrias de alumínio sob medida, persianas integradas, pele de vidro, Structural Glazing, portas em ACM, prazos e orçamentos em Divinópolis/MG.";

export const metadata = pageMetadata(title, description, "/perguntas-frequentes/");

const breadcrumbs = [
  { name: "Início", path: "/" },
  { name: "Perguntas frequentes", path: "/perguntas-frequentes/" },
] as const;

export default function FaqPage() {
  const schema = buildGraph([
    buildWebPageSchema({ path: "/perguntas-frequentes/", name: title, description }),
    buildBreadcrumbSchema(breadcrumbs),
    buildFaqSchema(faqs),
  ]);

  const institucional = faqs.filter((item) => item.category === "institucional");
  const produtos = faqs.filter((item) => item.category === "produtos");
  const orcamento = faqs.filter((item) => item.category === "orcamento");

  return (
    <>
      <JsonLd data={schema} />

      <section className={styles.pageHero}>
        <div className="container" data-page-enter>
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow">Perguntas frequentes</p>
          <h1>Dúvidas sobre esquadrias de alumínio e <em>vidros sob medida</em></h1>
          <p className={styles.intro}>
            Respostas objetivas sobre nossa fabricação em Divinópolis/MG, sistemas de esquadrias, fachadas de vidro,
            prazos contratuais e solicitação de orçamento.
          </p>
        </div>
      </section>

      <section className={`container ${styles.contentSection}`}>
        <h2 id="sobre-empresa" data-reveal>Sobre a Integrar Vidros e Esquadrias</h2>
        <div className={styles.faqList} data-reveal>
          {institucional.map((item) => (
            <details key={item.id} className={styles.faqItem} open>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>

        <h2 id="sobre-produtos" className={styles.faqGroupHeading} data-reveal>
          Produtos, sistemas e especificações técnicas
        </h2>
        <div className={styles.faqList} data-reveal>
          {produtos.map((item) => (
            <details key={item.id} className={styles.faqItem}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>

        <h2 id="comparativos" className={styles.faqGroupHeading} data-reveal>
          Comparativos técnicos rápidos
        </h2>
        <div className={styles.tableWrap} data-reveal>
          <table className={styles.compareTable}>
            <thead>
              <tr>
                <th>Critério</th>
                <th>Vidro Temperado</th>
                <th>Vidro Laminado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Processo</strong></td>
                <td>Tratamento térmico que aumenta a resistência mecânica.</td>
                <td>Duas ou mais chapas unidas por película interna (como PVB).</td>
              </tr>
              <tr>
                <td><strong>Comportamento na quebra</strong></td>
                <td>Fragmenta-se em pequenos pedaços menos cortantes.</td>
                <td>Os fragmentos permanecem presos à película, mantendo o vão fechado.</td>
              </tr>
              <tr>
                <td><strong>Aplicações comuns</strong></td>
                <td>Portas, janelas e divisórias onde não há risco de queda de altura.</td>
                <td>Guarda-corpos, fachadas, coberturas e ambientes com foco acústico/UV.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="sobre-orcamento" className={styles.faqGroupHeading} data-reveal>
          Orçamentos, prazos e atendimento regional
        </h2>
        <div className={styles.faqList} data-reveal>
          {orcamento.map((item) => (
            <details key={item.id} className={styles.faqItem}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>

        <p style={{ marginTop: "2rem" }}>
          Explore também nossas páginas detalhadas em{" "}
          <Link href="/servicos/" className={styles.cardLink}>
            Serviços e Soluções
          </Link>{" "}
          ou fale diretamente com a equipe em{" "}
          <Link href="/contato/" className={styles.cardLink}>
            Contato
          </Link>
          .
        </p>
      </section>

      <QuoteBand source="faq_page" />
    </>
  );
}
