"use client";

import Link from "next/link";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { company, whatsappLink } from "@/content/company";
import { services } from "@/content/services";
import { trackEvent } from "@/lib/analytics";
import styles from "./page.module.css";

const ALLOWED_EXTENSIONS = [".pdf", ".jpg", ".jpeg", ".png", ".webp"];
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

const formEndpoint = process.env.NEXT_PUBLIC_QUOTE_FORM_ENDPOINT?.trim() || null;

export function QuoteForm({ defaultService }: { defaultService?: string }) {
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "ready_contact" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fileError, setFileError] = useState("");
  const [fileName, setFileName] = useState("");
  const [summaryText, setSummaryText] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function handleFormStart() {
    if (started) return;
    setStarted(true);
    trackEvent("quote_form_start", { service: defaultService || "geral" });
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setFileError("");
    setFileName("");
    const file = event.target.files?.[0];
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    const hasValidMime = !file.type || ALLOWED_MIME_TYPES.includes(file.type);

    if (!hasValidExt || !hasValidMime) {
      setFileError("Formato não suportado. Envie arquivos PDF, JPG, PNG ou WebP.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setFileError("O arquivo excede o limite de 10 MB.");
      event.target.value = "";
      return;
    }

    setFileName(file.name);
    trackEvent("project_upload", { file_type: file.type || "unknown" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (fileError) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot anti-spam check
    if (String(data.get("empresa_website") || "").trim()) {
      return;
    }

    const nome = String(data.get("nome") || "").trim();
    const telefone = String(data.get("telefone") || "").trim();
    const cidade = String(data.get("cidade") || "").trim();
    const tipoObra = String(data.get("tipo_obra") || "").trim();
    const servico = String(data.get("servico") || "").trim();
    const mensagem = String(data.get("mensagem") || "").trim();
    const consentimento = data.get("privacidade") === "on";

    if (!nome || !telefone || !cidade || !consentimento) {
      setStatus("error");
      setFeedback("Preencha os campos obrigatórios e confirme a ciência da Política de Privacidade.");
      return;
    }

    const summary = [
      `Olá! Gostaria de solicitar um orçamento com a ${company.name}.`,
      `Nome: ${nome}`,
      `Telefone: ${telefone}`,
      `Cidade da obra: ${cidade}`,
      tipoObra ? `Tipo de obra: ${tipoObra}` : "",
      servico ? `Produto/serviço: ${servico}` : "",
      mensagem ? `Detalhes: ${mensagem}` : "",
      fileName ? `Projeto arquitetônico selecionado: ${fileName}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    setSummaryText(summary);

    if (formEndpoint) {
      try {
        setStatus("submitting");
        setFeedback("");
        const response = await fetch(formEndpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("Falha no envio");
        setStatus("success");
        setFeedback("Solicitação enviada com sucesso. Nossa equipe comercial retornará em breve.");
        trackEvent("quote_form_submit", { service: servico || "geral" });
        trackEvent("generate_lead", { channel: "form", service: servico || "geral" });
        form.reset();
        setFileName("");
      } catch {
        setStatus("error");
        setFeedback(
          `Não foi possível concluir o envio automático agora. Você pode falar diretamente pelo telefone ${company.phoneDisplay}.`
        );
      }
      return;
    }

    setStatus("ready_contact");
    setFeedback(
      "Resumo do pedido preparado. Como o envio automático por servidor ainda será configurado na hospedagem, utilize o canal direto abaixo ou copie o resumo."
    );
    trackEvent("quote_form_submit", { service: servico || "geral", mode: "static_summary" });
  }

  const directWa = whatsappLink(company.whatsapp, summaryText);

  return (
    <form
      ref={formRef}
      className={styles.quoteForm}
      onSubmit={handleSubmit}
      onFocus={handleFormStart}
      noValidate
      aria-describedby="form-feedback"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="empresa_website">Não preencha este campo</label>
        <input id="empresa_website" name="empresa_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label htmlFor="nome">Nome completo *</label>
          <input id="nome" name="nome" type="text" required autoComplete="name" placeholder="Seu nome" />
        </div>

        <div className={styles.field}>
          <label htmlFor="telefone">Telefone / WhatsApp *</label>
          <input id="telefone" name="telefone" type="tel" required autoComplete="tel" placeholder="(37) 99999-9999" />
        </div>

        <div className={styles.field}>
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com.br" />
        </div>

        <div className={styles.field}>
          <label htmlFor="cidade">Cidade da obra *</label>
          <input id="cidade" name="cidade" type="text" required placeholder="Ex.: Divinópolis/MG" />
        </div>

        <div className={styles.field}>
          <label htmlFor="tipo_obra">Tipo de obra</label>
          <select id="tipo_obra" name="tipo_obra" defaultValue="Residencial">
            <option value="Residencial">Residencial</option>
            <option value="Comercial">Comercial</option>
            <option value="Edifício / Construtora">Edifício / Construtora</option>
            <option value="Projeto de Arquitetura / Engenharia">Projeto de Arquitetura / Engenharia</option>
            <option value="Reforma">Reforma</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="servico">Produto ou serviço de interesse</label>
          <select id="servico" name="servico" defaultValue={defaultService || ""}>
            <option value="">Selecione uma opção</option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Solução arquitetônica personalizada">Solução arquitetônica personalizada</option>
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="mensagem">Detalhes do projeto (vãos, medidas aproximadas ou observações)</label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={4}
          placeholder="Conte o que você precisa, quantos vãos possui e em que fase está a obra."
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="projeto">Enviar projeto arquitetônico (opcional — PDF, JPG, PNG ou WebP até 10 MB)</label>
        <input
          id="projeto"
          name="projeto"
          type="file"
          accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
        />
        {fileName && <p className={styles.fieldHint}>Arquivo validado: {fileName}</p>}
        {fileError && (
          <p className={styles.fieldError} role="alert">
            {fileError}
          </p>
        )}
      </div>

      <div className={styles.checkboxField}>
        <input id="privacidade" name="privacidade" type="checkbox" required />
        <label htmlFor="privacidade">
          Declaro que li e concordo com o tratamento dos meus dados para retorno comercial conforme a{" "}
          <Link href="/politica-de-privacidade/">Política de Privacidade</Link> (LGPD). *
        </label>
      </div>

      <div className={styles.formActions}>
        <button type="submit" className="button button--primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Enviando..." : formEndpoint ? "Enviar formulário" : "Preparar resumo do orçamento"}
        </button>
        <a
          href={company.phoneHref}
          className="button button--outline"
          onClick={() => trackEvent("phone_click", { source: "quote_form" })}
        >
          Ligar: {company.phoneDisplay}
        </a>
      </div>

      <div id="form-feedback" aria-live="polite" className={styles.formFeedbackWrap}>
        {feedback && (
          <p className={status === "error" ? styles.fieldError : styles.fieldSuccess} role="status">
            {feedback}
          </p>
        )}
        {status === "ready_contact" && summaryText && (
          <div className={styles.summaryBox}>
            <pre>{summaryText}</pre>
            <div className={styles.formActions}>
              {directWa && (
                <a
                  href={directWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button--primary"
                  onClick={() => trackEvent("whatsapp_click", { source: "quote_form_summary" })}
                >
                  Enviar resumo pelo WhatsApp
                </a>
              )}
              <button
                type="button"
                className="button button--outline"
                onClick={() => {
                  if (navigator.clipboard) navigator.clipboard.writeText(summaryText);
                }}
              >
                Copiar resumo
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
