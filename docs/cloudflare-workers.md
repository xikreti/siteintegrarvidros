# Cloudflare Workers Static Assets

O site usa Next.js 16.4.6 e Turbopack. O App Router exporta HTML individual para seis páginas institucionais e nove serviços. Os serviços geram seus parâmetros e metadados em build a partir do catálogo local. Os componentes de servidor são pré-renderizados e os componentes interativos hidratam no navegador. Sitemap e robots são gerados estaticamente. O 404 global exporta a página de erro. As imagens continuam sendo servidas dos arquivos e formatos locais atuais, com as mesmas dimensões e configuração de next/image.

A falha do OpenNext em .next/standalone/.next/server/pages-manifest.json é compatível com o uso de um adaptador que espera um build standalone em um projeto configurado para output: export. A entrega deste repositório é out/. A configuração do Wrangler declara somente ativos estáticos. O repositório publicado não tinha dependência nem configuração do OpenNext para remover. No painel, substitua os comandos anteriores que instalam ou executam o adaptador.

## Painel da Cloudflare

Em Workers & Pages, conecte a raiz do repositório xikreti/siteintegrarvidros ao Worker siteintegrarvidros. Em Settings → Build, use os comandos abaixo quando a publicação for autorizada.

| Campo | Valor |
| --- | --- |
| Root directory | / |
| Production branch | main |
| Build command | npm run build:cloudflare |
| Deploy command | npm run deploy:cloudflare |
| Preview command | npx --no-install wrangler preview |
| Build variables de produção | SITE_PUBLIC=true e NODE_VERSION=24 |

Para prévias de branches, use SITE_PUBLIC=false nas variáveis específicas de Preview. Isso gera noindex, robots bloqueado e sitemap sem URLs. Controle de acesso é uma configuração separada do painel. Ative prévias remotas somente quando desejar compartilhar esse ambiente. Vincule o domínio oficial a esse Worker e confira DNS, certificado e URLs canônicas após autorização.

## Instalação e prévia local

    npm ci
    npm run typecheck
    npm run build:cloudflare
    npm run preview:cloudflare

O Wrangler usa http://127.0.0.1:8787 por padrão. Para conferir o HTML público sem publicar, defina SITE_PUBLIC=true apenas no ambiente do build local. O comando npm run deploy:cloudflare -- --dry-run valida o pacote sem publicar.

O preparo do export remove exclusivamente o HTML de erro do Next para /projetos/ quando o catálogo está vazio. A Cloudflare passa a responder 404 com a página de erro do site. Um HTML normal de projetos é preservado. No Windows, o preparo também alinha o nome dos arquivos de segmentos TXT com as URLs de prefetch que o Next gera.

## Integrações

O formulário usa JavaScript no cliente e, se configurado, envia para NEXT_PUBLIC_QUOTE_FORM_ENDPOINT. O endpoint externo deve permitir a origem do site, receber multipart e aplicar controles do lado servidor. Enquanto indisponível, o formulário usa a experiência atual de resumo local. O telefone cadastrado é o canal ativo e o WhatsApp depende de número comercial confirmado. A configuração do Worker estático não cria recebimento de formulários ou de anexos.

NEXT_PUBLIC_GA_MEASUREMENT_ID, NEXT_PUBLIC_GTM_ID, NEXT_PUBLIC_META_PIXEL_ID e NEXT_PUBLIC_GOOGLE_ADS_ID são opcionais e aplicadas em build. Configure-as apenas quando aprovadas. A auditoria do repositório não encontrou APIs Next, Server Actions, middleware, cookies ou cabeçalhos de requisição no App Router, redirects ou rewrites no Next que precisem de migração.

- [Rotas estáticas e erros 404](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)
- [Comandos do Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

## Validação local

- Instalação limpa com Node 24, TypeScript e build do Next aprovados. O contador do Next registrou 20 entradas de prerender. O sitemap público contém as 15 páginas canônicas.
- O Wrangler 4.172.1 serviu as 15 páginas com HTTP 200 e HTML idêntico ao arquivo exportado. Foram verificados canonical, diretiva de indexação pública, H1 único, Open Graph, Twitter Cards e parsing dos blocos JSON-LD. Robots aponta para o sitemap público.
- O acesso sem barra final redirecionou. Duas rotas inexistentes e a galeria vazia retornaram HTTP 404 com a página personalizada. A requisição de prefetch verificada retornou HTTP 200 no Windows.
- No Chrome, Home, serviço e contato foram abertos em 390 e 1280 px sem overflow horizontal ou erro de JavaScript. Os quatro slides estavam presentes e o formulário gerou resumo local sem POST, usando dados fictícios. O link telefônico estava presente. Envio externo e WhatsApp dependem de configuração real.
- A comparação de escopo confirmou que código visual, conteúdo, imagens e configuração Next são idênticos à referência b0f36e1. A inspeção em navegador cobriu as três páginas amostradas, sem comparação de screenshots pixel a pixel.
- O dry-run do Wrangler aprovou o empacotamento sem publicação. A auditoria do npm reportou zero vulnerabilidades na consulta. Não houve alteração de versão nos pacotes já registrados no lockfile.
