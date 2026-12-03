import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { company, formattedAddress } from "@/content/company";
import { buildBreadcrumbSchema, buildGraph, buildWebPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

const title = "Política de Privacidade (LGPD)";
const description =
  "Saiba como a Integrar Vidros e Esquadrias trata dados pessoais enviados para solicitações de orçamento e atendimento comercial, em conformidade com a LGPD.";

export const metadata = pageMetadata(title, description, "/politica-de-privacidade/");

const breadcrumbs = [
  { name: "Início", path: "/" },
  { name: "Política de privacidade", path: "/politica-de-privacidade/" },
] as const;

export default function PrivacyPolicyPage() {
  const schema = buildGraph([
    buildWebPageSchema({ path: "/politica-de-privacidade/", name: title, description }),
    buildBreadcrumbSchema(breadcrumbs),
  ]);

  return (
    <>
      <JsonLd data={schema} />

      <section className={styles.pageHero}>
        <div className="container" data-page-enter>
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow">Privacidade e transparência · LGPD</p>
          <h1>Política de <em>Privacidade</em></h1>
          <p className={styles.intro}>
            Esta política explica como a {company.legalName} coleta, utiliza e protege informações compartilhadas pelos
            visitantes deste site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
          </p>
        </div>
      </section>

      <section className={`container ${styles.contentSection}`}>
        <div className={styles.prose}>
          <h2>1. Controlador dos dados</h2>
          <p>
            <strong>{company.legalName}</strong> (nome fantasia <strong>{company.name}</strong>), inscrita no CNPJ{" "}
            <strong>{company.cnpj}</strong>, com sede na {formattedAddress()}, telefone comercial{" "}
            <a href={company.phoneHref}>{company.phoneDisplay}</a>.
          </p>

          <h2>2. Quais dados podem ser coletados</h2>
          <p>
            Ao solicitar um orçamento ou entrar em contato, você pode informar voluntariamente nome, telefone, e-mail,
            cidade da obra, tipo de obra, produtos de interesse, descrição do projeto e arquivos anexados (como plantas
            em PDF ou fotos dos vãos).
          </p>

          <h2>3. Finalidade do tratamento</h2>
          <p>
            Os dados são utilizados exclusivamente para análise técnica, elaboração de orçamento sob medida, retorno
            comercial solicitado pelo titular e cumprimento de obrigações legais ou contratuais. Não comercializamos
            dados pessoais com terceiros.
          </p>

          <h2>4. Métricas de navegação e cookies</h2>
          <p>
            Quando ferramentas de análise de audiência estiverem habilitadas pela empresa, somente eventos agregados de
            navegação e interação são registrados, sem envio de nomes, telefones, e-mails, mensagens ou arquivos dos
            clientes para plataformas de analytics.
          </p>

          <h2>5. Armazenamento e segurança</h2>
          <p>
            Adotamos práticas técnicas e organizacionais compatíveis com a proteção contra acessos não autorizados,
            vazamentos ou alterações indevidas, mantendo os dados somente pelo tempo necessário ao atendimento
            comercial e exigências legais.
          </p>

          <h2>6. Direitos do titular</h2>
          <p>
            Nos termos da LGPD, você pode solicitar confirmação de existência de tratamento, acesso, correção ou
            exclusão de seus dados pessoais entrando em contato pelo telefone comercial{" "}
            <a href={company.phoneHref}>{company.phoneDisplay}</a> ou presencialmente em nossa sede em Divinópolis/MG.
          </p>
        </div>
      </section>
    </>
  );
}
