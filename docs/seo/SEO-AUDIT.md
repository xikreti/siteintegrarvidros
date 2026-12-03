# Auditoria Técnica Inicial — Integrar Vidros e Esquadrias

Data da auditoria: **02/12/2026**

## 1. Arquitetura identificada
- **Framework:** Next.js `16.4.6` (App Router) com `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`, `poweredByHeader: false`.
- **Linguagem:** TypeScript `5.9` estrito (`tsc --noEmit`) + React `19.2.0`.
- **Estilização:** CSS Modules (`globals.css`, `shell.module.css`, `page.module.css`) na aplicação principal e Tailwind CSS CDN + CSS dedicado nas páginas experimentais em `public/`.
- **Estratégia de renderização:** Exportação estática (SSG) para `out/`, entregando HTML completo pré-renderizado sem depender de JavaScript no cliente para indexação do conteúdo principal.
- **Rotas iniciais encontradas:** `/`, `/servicos/`, `/sobre/`, `/contato/`, `/projetos/` (oculto por `notFound()`), `/404`, além das páginas experimentais `/experiencia/`, `/teste-paginamaison/` (com a Hero Section de 4 slides) e `/teste-pagina-aether/`.

## 2. Diagnóstico antes da implementação

| Área | Situação inicial identificada | Risco / Impacto |
|---|---|---|
| Dados institucionais (NAP) | `src/content/company.ts` possuía `whatsapp`, `serviceArea`, `email` e `officialUrl` como `null`; ausência de Razão Social, CNPJ, fundação (2011), endereço e telefone comercial. | Entidade local incompleta para Google Search, Google Maps e motores de IA. |
| Catálogo de serviços | `src/content/services.ts` com array `services: []` vazio e sem páginas individuais por solução. | Baixa cobertura semântica para buscas comerciais específicas (pele de vidro, persiana integrada, portas em ACM, guarda-corpo). |
| Metadados & Social | Ausência de Twitter Cards, `themeColor`, `hreflang` pt-BR e títulos/descrições otimizados para intenção local. | CTR reduzido e compartilhamentos incompletos. |
| Dados estruturados (JSON-LD) | Nenhum Schema.org no site principal Next.js. | Menor clareza de entidade, serviço, breadcrumbs e FAQ para mecanismos de busca e LLMs. |
| AEO & FAQ | Sem seção institucional estruturada para respostas diretas e sem página dedicada de perguntas frequentes. | Baixa elegibilidade para respostas em AI Overviews, ChatGPT Search e Perplexity. |
| `robots.txt` & `sitemap.xml` | `robots.ts` genérico sem distinção entre crawlers de busca IA e treinamento; `sitemap.ts` sem `lastModified`, `priority` ou rotas de serviços/FAQ. | Controle insuficiente de rastreamento e descoberta incompleta de URLs. |
| Formulário & LGPD | `/contato/` sem formulário estruturado de orçamento nem `/politica-de-privacidade/`. | Atrito na conversão e lacuna de conformidade LGPD. |
| Carrossel da Hero experimental | Sem controles acessíveis de pausa/navegação por teclado, sem `fetchpriority="high"` explícito no LCP e com nomes genéricos de arquivo (`photo-*.avif`). | Oportunidade de melhoria em acessibilidade WCAG 2.2 AA e SEO de imagens. |
| Prévia estática (`preview.mjs`) | Sem MIME type para `.avif`/`.svg` e sem cabeçalhos básicos de segurança. | Assets AVIF servidos como `application/octet-stream` na prévia local. |

## 3. Resultado após a implementação (Comparativo)
- **Rotas públicas indexáveis geradas (SSG):** de 4 páginas básicas para **14 páginas ricas** (`/`, `/servicos/`, 8 páginas `/servicos/[slug]/`, `/sobre/`, `/perguntas-frequentes/`, `/contato/`, `/politica-de-privacidade/`).
- **JSON-LD:** de 0 para **29 blocos `@graph` válidos** ligados via `@id` (`#organization`, `#website`, `#webpage`, `Service`, `BreadcrumbList`, `FAQPage`, `AboutPage`, `ContactPage`).
- **Links internos quebrados:** **0** (validado em todos os arquivos de `out/`).
- **Hierarquia H1:** exatamente **1 `<h1>` por página** em 100% das rotas.
- **Preservação visual:** identidade visual da aplicação Next.js e Hero de 4 slides em `public/teste-paginamaison/` preservadas integralmente.
