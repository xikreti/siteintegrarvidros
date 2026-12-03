# Integrar Vidros e Esquadrias

Site institucional em português do Brasil, com catálogo e páginas individuais de serviços, apresentação da empresa, perguntas frequentes e contato. A galeria `/projetos/` entra na navegação quando houver fotos autorizadas.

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

## Atualizar conteúdo

- `src/content/company.ts` concentra o WhatsApp, a área de atendimento, o e-mail opcional e a origem oficial. Informe o WhatsApp no padrão internacional, somente dígitos, com 55 e DDD. Use a origem HTTPS sem barra final, por exemplo `https://www.exemplo.com.br`.
- `src/content/services.ts` contém as categorias, as descrições e os itens do submenu Serviços.
- `src/content/projects.ts` recebe somente projetos aprovados, com imagens autorizadas em `public/imagens/`, dimensões e texto alternativo. Com a lista vazia, a galeria fica fora do menu e do sitemap.
- As cores e as regras compartilhadas estão em `src/app/globals.css`. A logomarca e as imagens das páginas são configuradas em `src/content/media.ts` e ficam em `public/imagens/`.

## Publicar e atualizar

1. Gere o build padrão e valide a prévia local. Confira a navegação e o fluxo de orçamento em celular e desktop, além da página 404.
2. Após a aprovação do conteúdo, confira os dados comerciais e o domínio. O build público exige uma origem HTTPS válida, telefone comercial ou WhatsApp, região e ao menos um serviço confirmado.
3. No PowerShell, execute `$env:SITE_PUBLIC = "true"`, rode `npm run build` e limpe a variável com `Remove-Item Env:SITE_PUBLIC` depois de gerar o artefato. Em shells POSIX, use `SITE_PUBLIC=true npm run build`. Verifique as URLs canônicas, `robots.txt` e `sitemap.xml` no conteúdo de `out/`.
4. Após a revisão, publique o conteúdo de `out/` na hospedagem estática escolhida e configure o domínio oficial e o HTTPS. Use `404.html` como página de erro para URLs inexistentes. Se usar o Sites, mantenha o manifesto de hospedagem no repositório vinculado a essa implantação.
5. Confirme o acesso pelo domínio, o sitemap e o fluxo de orçamento em um celular. Guarde o commit publicado para identificar a versão ao atualizar ou reverter.
