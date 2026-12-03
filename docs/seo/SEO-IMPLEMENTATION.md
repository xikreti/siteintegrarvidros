# Documentação da Implementação de SEO Técnico

## 1. Centralização de configurações e dados
- [`src/content/company.ts`](../../src/content/company.ts): fonte única da entidade institucional (nome fantasia, razão social, CNPJ `14.543.739/0001-54`, fundação `2011-10-31`, endereço completo em Divinópolis/MG, telefone `+55 37 3214-3574`, link Google Maps, domínio oficial `https://integrarvidros.com.br` e pendências tipadas como `null` sem dados inventados).
- [`src/content/services.ts`](../../src/content/services.ts): 2 categorias e 8 páginas comerciais completas sob medida com metadados exclusivos, benefícios, aplicações, características técnicas, personalização, FAQ, links relacionados e mensagem contextual de WhatsApp.
- [`src/content/faq.ts`](../../src/content/faq.ts): 18 perguntas frequentes estruturadas por categoria (`institucional`, `produtos`, `orcamento`).
- [`src/lib/site.ts`](../../src/lib/site.ts): gerador centralizado `pageMetadata()` com `title`, `description`, `robots` (`index`, `follow`, `max-image-preview: large`), `alternates.canonical`, `hreflang` `pt-BR`, Open Graph e Twitter Cards (`summary_large_image`).
- [`src/lib/schema.ts`](../../src/lib/schema.ts): construtor centralizado de Schema.org JSON-LD (`@graph`) com escape seguro contra XSS (`\u003c`).
- [`src/lib/analytics.ts`](../../src/lib/analytics.ts): rastreamento centralizado de 11 eventos de conversão via variáveis de ambiente (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`), sem envio de PII.

## 2. Rotas implementadas e arquitetura semântica
- `/` — Página inicial com H1 otimizado, seção institucional AEO (*"Especialistas em vidros e esquadrias de alumínio em Minas Gerais"*), cartões de soluções, preview de FAQ e CTA comercial.
- `/servicos/` — Hub de soluções ligando as duas frentes principais às 8 páginas dedicadas.
- `/servicos/[slug]/` — 8 páginas SSG geradas via `generateStaticParams`:
  - `/servicos/esquadrias-de-aluminio/`
  - `/servicos/portas-e-janelas-de-aluminio/`
  - `/servicos/persianas-integradas/`
  - `/servicos/pele-de-vidro/`
  - `/servicos/portas-em-acm/`
  - `/servicos/guarda-corpos-de-vidro/`
  - `/servicos/vidros-temperados-e-laminados/`
  - `/servicos/fechamento-de-area-gourmet/`
- `/sobre/` — Página institucional E-E-A-T com histórico desde 2011, CNPJ, endereço e telefone.
- `/perguntas-frequentes/` — Central completa de 18 FAQs + tabela comparativa (Vidro Temperado × Vidro Laminado).
- `/contato/` — Canais oficiais (telefone, endereço + Google Maps, WhatsApp condicional) + formulário acessível de orçamento (`QuoteForm`) com validação de upload (PDF/JPG/PNG/WebP até 10 MB), honeypot anti-spam e ciência LGPD.
- `/politica-de-privacidade/` — Política de Privacidade em conformidade com a LGPD (Lei nº 13.709/2018).
- `/projetos/` — Preparado com estrutura tipada, mantendo `notFound()` e fora do sitemap até inclusão de fotos reais autorizadas.
- `/404` — Página de erro semântica com `noindex, nofollow` e links úteis de recuperação.

## 3. Rastreamento, Sitemap e `llms.txt`
- [`src/app/robots.ts`](../../src/app/robots.ts): em build público (`SITE_PUBLIC=true`), libera explicitamente `Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User` e `PerplexityBot` para rotas públicas, bloqueia rotas experimentais (`/experiencia/`, `/teste-paginamaison/`, `/teste-pagina-aether/`), bloqueia crawlers de treinamento por padrão (`GPTBot`, `Google-Extended`, `CCBot`, `anthropic-ai`, `ClaudeBot`, `Bytespider`) e declara `Sitemap: https://integrarvidros.com.br/sitemap.xml`.
- [`src/app/sitemap.ts`](../../src/app/sitemap.ts): gera XML válido contendo somente as 14 rotas públicas indexáveis com URLs canônicas absolutas e `lastmod`.
- [`public/llms.txt`](../../public/llms.txt): documentação pública complementar (recurso experimental, complementar ao HTML semântico e sitemap).

## 4. Otimização da Hero de 4 slides (`public/teste-paginamaison/`)
- Preservados 100% da identidade visual, dos 4 slides, textos, cores e animação híbrida (loop automático + scroll-effect).
- Imagens principais copiadas com nomes descritivos (`esquadrias-aluminio-alto-padrao-divinopolis.avif` e `fachada-vidro-esquadrias-alto-padrao.avif`), `preload` + `fetchpriority="high"` no slide LCP (`#L0`) e `loading="lazy"` nos slides subsequentes.
- Adicionados controles acessíveis WCAG 2.2 AA (`role="region"`, `aria-roledescription="carrossel"`, botões Anterior/Próximo, indicadores de slide, botão Pausar/Retomar com `aria-pressed` e navegação por teclado `ArrowLeft`/`ArrowRight`).

## 5. Pendências que dependem da empresa / infraestrutura externa
- Confirmar número oficial de **WhatsApp** (`src/content/company.ts` → `whatsapp`).
- Confirmar **e-mail comercial** (`email`), **horário de funcionamento** (`openingHours`) e **redes sociais oficiais** (`socialProfiles`).
- Configurar endpoint backend seguro para submissão automática do formulário (`NEXT_PUBLIC_QUOTE_FORM_ENDPOINT`), se desejado na hospedagem estática.
- Configurar redirecionamentos `http → https` e `www → sem www` (ou vice-versa, mantendo consistência com `https://integrarvidros.com.br/`) e cabeçalhos HTTP de segurança (HSTS, CSP) na hospedagem/CDN.
- Adicionar fotos reais autorizadas da fábrica, equipe e obras em `src/content/projects.ts`.
