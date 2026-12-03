# Relatório de Performance, Core Web Vitals e Acessibilidade

## 1. Metas de experiência real (p75) e Lighthouse
- **LCP (Largest Contentful Paint):** meta ≤ `2,5 s`
- **INP (Interaction to Next Paint):** meta ≤ `200 ms`
- **CLS (Cumulative Layout Shift):** meta ≤ `0,1`
- **Lighthouse (Mobile & Desktop):** meta ≥ `90` em Performance, Accessibility, Best Practices e SEO.

> *Nota técnica:* resultados laboratoriais do Lighthouse em ambiente local não substituem dados reais de campo (CrUX / Search Console Core Web Vitals) após a publicação.

## 2. Otimizações implementadas no site principal (Next.js SSG)
- **Exportação 100% estática (`output: "export"`):** HTML completo entregue diretamente da CDN/servidor, com mínimo JavaScript no cliente (Server Components em todas as páginas; Client Components restritos a `MobileNav`, `QuoteLink`, `QuoteForm` e `AnalyticsScripts`).
- **Zero dependências externas adicionadas:** nenhum pacote pesado foi instalado no `package.json`.
- **Imagens otimizadas:** `ArchitecturePhoto` utiliza `<picture>` responsivo (`arquitetura-720.webp` em mobile e `arquitetura-1440.webp` em desktop) com `width="1440"`, `height="960"` (evitando CLS) e `fetchPriority="high"` para acelerar o LCP.
- **Analytics sob demanda (zero custo sem IDs):** `AnalyticsScripts` só carrega scripts `afterInteractive` quando `NEXT_PUBLIC_GA_MEASUREMENT_ID` ou `NEXT_PUBLIC_GTM_ID` forem configurados em produção.
- **Fontes nativas no site institucional (`globals.css`):** zero bloqueio de renderização por web fonts externas.
- **Segurança no servidor de prévia (`scripts/preview.mjs`):** adicionados MIME types `.avif`/`.svg` e cabeçalhos `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `X-Frame-Options: SAMEORIGIN`.

## 3. Otimizações implementadas na Hero experimental (`public/teste-paginamaison/`)
- **LCP priorizado:** `<link rel="preload" as="image" href="./images/esquadrias-aluminio-alto-padrao-divinopolis.avif" fetchpriority="high">` + `fetchpriority="high"` e `decoding="sync"` no 1º slide (`#L0`).
- **Carregamento não prioritário:** `loading="lazy"` e `decoding="async"` nos slides 2, 3 e 4 (`#L1`, `#L2`, `#L3`), evitando disputa de banda no carregamento inicial.
- **Animações aceleradas por GPU:** barra de progresso usa `transform: scaleX(...)` com `will-change: transform`, sem causar reflow/CLS.
- **Acessibilidade WCAG 2.2 AA no carrossel:** `role="region"`, `aria-roledescription="carrossel"`, controles de slide anterior/próximo, indicadores com `aria-current`, botão de pausar/retomar rotação automática (`aria-pressed`), suporte a teclado (`ArrowLeft` / `ArrowRight`), pausa automática no hover dos CTAs e respeito integral a `prefers-reduced-motion`.
- **Pendência para promoção à produção:** caso a página `/teste-paginamaison/` venha a substituir a Home em produção, compilar o Tailwind CSS localmente (removendo o `cdn.tailwindcss.com`) e hospedar localmente as imagens dos slides 2 e 3 (`living.jpg` e `void.jpg` em AVIF/WebP).

## 4. Validações executadas neste ambiente
- `npm run typecheck`: **aprovado (0 erros)**.
- `node --check` em todos os scripts JS (`teste-paginamaison/script.js`, `teste-pagina-aether/script.js`, `experiencia/landing.js`, `scripts/preview.mjs`): **aprovado (0 erros)**.
- `SITE_PUBLIC=true npm run build`: **aprovado (19/19 páginas geradas em 1,035 s)**.
- Script automatizado de HTML/JSON-LD/links internos em `out/`: **aprovado (0 erros em 16 páginas)**.
- **Limitação deste ambiente:** Lighthouse CLI e testes de CrUX em domínio público dependem do ambiente de hospedagem final com HTTPS, compressão Brotli/Gzip e cache HTTP configurados — executar no [PageSpeed Insights](https://pagespeed.web.dev/) logo após o deploy.
