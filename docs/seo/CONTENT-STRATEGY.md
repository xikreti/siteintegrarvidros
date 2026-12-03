# Estratégia de Conteúdo, Portfólio e Blog Técnico

## 1. Portfólio de Obras Reais (`/projetos/`)
A estrutura tipada já está pronta em [`src/content/projects.ts`](../../src/content/projects.ts). Assim que a empresa reunir fotografias reais autorizadas, cada projeto deverá incluir:
- Nome do empreendimento (quando autorizado — nunca divulgar endereços residenciais privados).
- Cidade e categoria (`Residencial`, `Comercial`, `Corporativo`).
- Descrição objetiva do desafio técnico, soluções utilizadas (linha de esquadrias, vidros, ACM, guarda-corpo) e resultado final.
- Links internos para as páginas de serviço correspondentes em `/servicos/[slug]/` e CTA de orçamento.

> *Regra de E-E-A-T:* nunca apresentar imagens geradas por IA como fotografias de obras executadas pela empresa.

## 2. Roadmap de Blog Técnico (qualidade acima de volume)
Publicar artigos somente quando revisados tecnicamente pela equipe da Integrar, com data real de publicação/atualização, autoria editorial verdadeira, imagens reais e links internos para `/servicos/[slug]/` e `/contato/`.

### Pauta prioritária recomendada
1. **Esquadrias de alumínio: vantagens, tipos e aplicações** → link para `/servicos/esquadrias-de-aluminio/`
2. **Como escolher esquadrias para uma residência de alto padrão** → link para `/servicos/esquadrias-de-aluminio/` e `/servicos/portas-e-janelas-de-aluminio/`
3. **O que é pele de vidro e quais são suas vantagens?** → link para `/servicos/pele-de-vidro/`
4. **Como funciona o sistema Structural Glazing?** → link para `/servicos/pele-de-vidro/`
5. **Vidro temperado ou laminado: qual a diferença?** → link para `/servicos/vidros-temperados-e-laminados/` e `/servicos/guarda-corpos-de-vidro/`
6. **Como escolher uma porta em ACM para entrada principal** → link para `/servicos/portas-em-acm/`
7. **Janelas com persiana integrada: conforto, escurecimento e automação** → link para `/servicos/persianas-integradas/`
8. **Esquadrias pretas na arquitetura contemporânea** → link para `/servicos/esquadrias-de-aluminio/`
9. **Guarda-corpos de vidro: estética e segurança normativa** → link para `/servicos/guarda-corpos-de-vidro/`
10. **Como solicitar um orçamento de esquadrias de alumínio e quais informações enviar** → link para `/contato/` e `/perguntas-frequentes/`
11. **Como funciona o processo de fabricação e instalação sob medida** → link para `/sobre/`
12. **Cuidados e manutenção de esquadrias de alumínio** → link para `/servicos/esquadrias-de-aluminio/`
13. **Soluções em vidro e alumínio para fechamento de áreas gourmet** → link para `/servicos/fechamento-de-area-gourmet/`
14. **Esquadrias sob medida para construtoras e grandes empreendimentos** → link para `/contato/`

## 3. Arquitetura de Links Internos (já aplicada e para expansão)
- Home (`/`) → `/servicos/`, todas as 8 páginas `/servicos/[slug]/`, `/perguntas-frequentes/` e `/contato/`.
- Cada página `/servicos/[slug]/` → breadcrumbs (`Início > Serviços > Solução`), 3 soluções relacionadas e CTA contextualizado para orçamento.
- `/perguntas-frequentes/` → links contextuais para `/servicos/` e `/contato/`.
- Rodapé global → links rastreáveis para todas as rotas institucionais + `/politica-de-privacidade/`.
