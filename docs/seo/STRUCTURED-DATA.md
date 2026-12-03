# Dados Estruturados — Schema.org (JSON-LD)

## 1. Arquitetura centralizada
Todos os dados estruturados do site principal são gerados a partir de [`src/lib/schema.ts`](../../src/lib/schema.ts) e renderizados de forma segura contra XSS via [`src/components/json-ld.tsx`](../../src/components/json-ld.tsx) (escapando `<` para `\u003c`, seguindo a documentação oficial do Next.js 16).

## 2. Identificadores globais (`@id`)
- **Organização / Negócio Local:** `https://integrarvidros.com.br/#organization` (`@type: ["HomeAndConstructionBusiness", "Organization"]`)
- **Website:** `https://integrarvidros.com.br/#website` (`@type: "WebSite"`)
- **Logotipo:** `https://integrarvidros.com.br/#logo` (`@type: "ImageObject"`)

Todas as páginas referenciam essas entidades por `@id`, evitando duplicação ou entidades conflitantes.

## 3. Schemas aplicados por rota

| Rota | Tipos JSON-LD emitidos |
|---|---|
| Global (`layout.tsx`) | `HomeAndConstructionBusiness`, `Organization`, `WebSite`, `ImageObject`, `OfferCatalog`, `ContactPoint`, `PostalAddress` |
| `/` | `WebPage`, `FAQPage` (6 perguntas em destaque) |
| `/servicos/` | `CollectionPage`, `BreadcrumbList` |
| `/servicos/[slug]/` (8 páginas) | `WebPage`, `BreadcrumbList`, `Service`, `FAQPage` |
| `/sobre/` | `AboutPage`, `BreadcrumbList` |
| `/perguntas-frequentes/` | `WebPage`, `BreadcrumbList`, `FAQPage` (18 perguntas) |
| `/contato/` | `ContactPage`, `BreadcrumbList` |
| `/politica-de-privacidade/` | `WebPage`, `BreadcrumbList` |
| `/teste-paginamaison/` (experimental, `noindex`) | `HomeAndConstructionBusiness`, `Organization`, `WebSite` |

## 4. Diretrizes de conformidade respeitadas
- **Zero `AggregateRating` artificial:** nenhuma nota, estrela ou contagem falsa de clientes foi adicionada.
- **Zero `Product` indevido ou preço fictício:** soluções fabricadas sob medida utilizam `Service` com `provider` apontando para `#organization`.
- **Somente propriedades verificadas:** `email`, `openingHoursSpecification`, `geo` e `sameAs` permanecem omitidos até que a empresa confirme oficialmente esses valores em `src/content/company.ts`.

## 5. Validação executada e próximos passos
- **Validação local automatizada:** todos os **29 scripts `application/ld+json`** nas 16 páginas exportadas em `out/` foram parseados com sucesso (`0` erros de sintaxe JSON).
- **Validação pós-deploy obrigatória:** após publicar em `https://integrarvidros.com.br/`, validar as URLs principais no [Google Rich Results Test](https://search.google.com/test/rich-results) e no [Schema Markup Validator](https://validator.schema.org/).
