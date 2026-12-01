# Integrar Vidros e Esquadrias

Site institucional em português do Brasil, com páginas de início, serviços, sobre e contato. O projeto também inclui a landing page `/experiencia/`, com exemplos ilustrativos de aplicações de vidros e esquadrias. A galeria `/projetos/` entra na navegação quando houver fotos autorizadas.

O site usa Next.js App Router, React, TypeScript estrito e CSS Modules. O build gera os arquivos estáticos em `out/`.

## Desenvolvimento local

Use Node.js 22 ou superior e npm, na raiz do projeto.

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000/). Para validar o projeto e revisar o build localmente, execute:

```sh
npm run typecheck
npm run build
npm run preview
```

A prévia do build fica em [127.0.0.1:4173](http://127.0.0.1:4173/). O build padrão inclui `noindex` e gera um sitemap vazio. As verificações do GitHub Actions rodam em pushes e pull requests.

## Landing page experimental

A página em `public/experiencia/index.html` usa HTML, CSS, Tailwind via CDN e JavaScript puro. Abra `http://localhost:3000/experiencia/index.html` no desenvolvimento ou `http://127.0.0.1:4173/experiencia/` na prévia do build. A página aponta para o contato institucional e usa `noindex`. Para usá-la em produção, compile as classes Tailwind em CSS estático antes de remover o `noindex`.

As imagens ilustrativas `public/experiencia/imagens/interior.webp` e `public/experiencia/imagens/varanda.webp` foram geradas com o ImageGen integrado a partir deste pedido.

> A realistic architectural photography diptych for a Brazilian glazing company website. Left panel: a wide modern living room facing a wooded courtyard through large graphite aluminum-framed sliding glass doors, sheer evening light and soft oak furniture. Right panel: modern Brazilian apartment veranda, views over a quiet city and trees through folding graphite aluminum-framed glass panels, warm stone and green dusk. Clean vertical dividing line exactly in center, horizontal framing, two completely independent images, natural photography, no words, no people, no framelines or logos.

## Atualizar conteúdo

- `src/content/company.ts` concentra o WhatsApp, a área de atendimento, o e-mail opcional e a origem oficial. Informe o WhatsApp no padrão internacional, somente dígitos, com 55 e DDD. Use a origem HTTPS sem barra final, por exemplo `https://www.exemplo.com.br`.
- `src/content/services.ts` contém as duas categorias institucionais e a lista de serviços confirmados.
- `src/content/projects.ts` recebe somente projetos aprovados, com imagens autorizadas em `public/imagens/`, dimensões e texto alternativo. Com a lista vazia, a galeria fica fora do menu e do sitemap.
- As cores e as regras compartilhadas estão em `src/app/globals.css`. O PNG original da marca está em `public/imagens/marca-original.png`.
- A imagem da página inicial é ilustrativa e foi gerada com o ImageGen integrado. Os arquivos são `public/imagens/arquitetura-720.webp` e `public/imagens/arquitetura-1440.webp`.

> Photorealistic natural architectural photography for the hero of a Brazilian glass and windows company website, wide landscape 3:2. An elegant contemporary Brazilian single-story courtyard residence seen at eye level from its garden, prominent large floor-to-ceiling glass panels and precise dark graphite aluminum window frames, cantilevered flat roof of exposed light gray concrete with warm hardwood soffit, tropical garden and subtle reflection in glass, natural bright late-afternoon light, refined Brazilian architecture magazine art direction, clear geometry, realistic materials, natural colors, careful straight verticals. Put corner of glazing left of center, garden below, no people, no signage, no text, no watermark. Single uninterrupted editorial photograph.

## Publicar e atualizar

1. Gere o build padrão e valide a prévia local. Confira a navegação e o fluxo de orçamento em celular e desktop, além da página 404.
2. Após a aprovação do conteúdo, preencha os dados comerciais e confira o número do WhatsApp e o endereço do domínio. O build público exige uma origem HTTPS válida, WhatsApp, região e ao menos um serviço confirmado.
3. No PowerShell, execute `$env:SITE_PUBLIC = "true"`, rode `npm run build` e limpe a variável com `Remove-Item Env:SITE_PUBLIC` depois de gerar o artefato. Em shells POSIX, use `SITE_PUBLIC=true npm run build`. Verifique as URLs canônicas, `robots.txt` e `sitemap.xml` no conteúdo de `out/`.
4. Após a revisão, publique o conteúdo de `out/` na hospedagem estática escolhida e configure o domínio oficial e o HTTPS. Use `404.html` como página de erro para URLs inexistentes. Se usar o Sites, mantenha o manifesto de hospedagem no repositório vinculado a essa implantação.
5. Confirme o acesso pelo domínio, o sitemap e o fluxo de orçamento pelo WhatsApp em um celular. Guarde o commit publicado para identificar a versão ao atualizar ou reverter.
