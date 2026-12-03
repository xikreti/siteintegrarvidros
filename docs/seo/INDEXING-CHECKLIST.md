# Checklist de Publicação, Indexação e Configurações Externas

Este guia reúne todas as etapas manuais obrigatórias antes e logo após publicar o site em `https://integrarvidros.com.br/`. *(Nenhuma alteração externa em contas, DNS ou produção foi executada automaticamente.)*

## 1. Pré-publicação (Código & Conteúdo)
- [ ] Confirmar e preencher **WhatsApp comercial** oficial em `src/content/company.ts` (`whatsapp` somente dígitos: `5537...`).
- [ ] Confirmar e preencher **e-mail comercial**, **horário de atendimento** e **links de redes sociais** em `src/content/company.ts`.
- [ ] Definir endpoint seguro de recebimento do formulário de orçamento (`NEXT_PUBLIC_QUOTE_FORM_ENDPOINT`) com proteção anti-spam server-side, se for utilizar envio direto pelo site.
- [ ] Definir variáveis de ambiente reais de analytics (`NEXT_PUBLIC_GTM_ID` ou `NEXT_PUBLIC_GA_MEASUREMENT_ID`) somente com IDs de produção.
- [ ] Rodar o build público:
  - PowerShell: `$env:SITE_PUBLIC = "true"; npm run build; Remove-Item Env:SITE_PUBLIC`
  - Validar `out/robots.txt`, `out/sitemap.xml` e `out/index.html` antes do deploy.

## 2. Hospedagem, DNS, HTTPS e Cabeçalhos
- [ ] Configurar certificado SSL/TLS (HTTPS obrigatório).
- [ ] Configurar redirecionamento permanente `301` de `http://` para `https://` e de `https://www.integrarvidros.com.br/` para `https://integrarvidros.com.br/` (garantindo consistência com as canonicals).
- [ ] Configurar `404.html` como página de erro personalizada com status HTTP `404`.
- [ ] Habilitar compressão **Brotli/Gzip** e cache longo (`Cache-Control: public, max-age=31536000, immutable`) para `/_next/static/*` e imagens versionadas.
- [ ] Configurar cabeçalhos HTTP de segurança: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN` e `Content-Security-Policy` compatível.
- [ ] Verificar no WAF/CDN que `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User` e `PerplexityBot` não estejam bloqueados indevidamente.

## 3. Google Search Console
1. Acesse [search.google.com/search-console](https://search.google.com/search-console) e adicione a propriedade de domínio `integrarvidros.com.br` (verificação via registro TXT no DNS).
2. No menu **Sitemaps**, envie `https://integrarvidros.com.br/sitemap.xml`.
3. Use a **Inspeção de URL** em `/`, `/servicos/`, `/servicos/esquadrias-de-aluminio/`, `/servicos/pele-de-vidro/`, `/perguntas-frequentes/` e `/contato/`, solicitando indexação inicial.
4. Acompanhe os relatórios **Páginas**, **Core Web Vitals** e **Experiência na página**.

## 4. Google Business Profile (SEO Local & Google Maps)
1. Reivindique ou atualize o perfil da **Integrar Vidros e Esquadrias**.
2. Garanta NAP idêntico ao site:
   - **Nome:** Integrar Vidros e Esquadrias
   - **Endereço:** Rua Rio de Janeiro, 2901, Rancho Alegre, Divinópolis – MG, CEP 35502-456
   - **Telefone:** +55 37 3214-3574
   - **Website:** `https://integrarvidros.com.br/`
3. Defina categoria principal (ex.: *Fabricante de esquadrias de alumínio* / *Vidraçaria*) e categorias secundárias coerentes.
4. Publique fotos reais da fachada da fábrica, showroom, equipe e obras autorizadas; cadastre os serviços principais e responda avaliações reais de clientes.

## 5. Bing Webmaster Tools (alimenta Bing, Copilot e parte do ecossistema IA)
1. Acesse [bing.com/webmasters](https://www.bing.com/webmasters/) (é possível importar direto do Google Search Console).
2. Envie `https://integrarvidros.com.br/sitemap.xml` e confirme o rastreamento de `robots.txt`.

## 6. Analytics, GTM e Validação Final
- [ ] Validar disparo dos eventos (`phone_click`, `whatsapp_click`, `quote_form_start`, `quote_form_submit`, `project_upload`, `generate_lead`) no modo Debug do GA4/GTM, garantindo ausência de dados pessoais (PII).
- [ ] Testar `https://integrarvidros.com.br/` e páginas de serviço no [PageSpeed Insights](https://pagespeed.web.dev/) (Mobile e Desktop).
- [ ] Testar dados estruturados no [Google Rich Results Test](https://search.google.com/test/rich-results) e [Schema Markup Validator](https://validator.schema.org/).
