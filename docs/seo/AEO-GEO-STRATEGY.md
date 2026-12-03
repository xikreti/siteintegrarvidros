# Estratégia de AEO (Answer Engine Optimization) e GEO (Generative Engine Optimization)

## 1. Objetivo
Estruturar a presença digital da **Integrar Vidros e Esquadrias** para que tanto buscadores tradicionais (Google, Bing) quanto mecanismos baseados em IA (Google AI Overviews, Google AI Mode, Gemini, ChatGPT Search, Copilot, Perplexity) compreendam de forma inequívoca:
- **Entidade:** Integrar Vidros e Esquadrias (`INTEGRAR VIDROS E ESQUADRIAS INDUSTRIA E COMERCIO LTDA.`, CNPJ `14.543.739/0001-54`).
- **Localização:** Rua Rio de Janeiro, 2901, Rancho Alegre, Divinópolis/MG, CEP 35502-456.
- **Tempo de atuação:** Desde 31/10/2011.
- **Especialidade:** Fabricação sob medida e instalação especializada de esquadrias de alumínio de alto padrão e soluções arquitetônicas em vidro.

## 2. Pilares AEO implementados
1. **Seção institucional de resposta direta na Home:** bloco fixo *"Especialistas em vidros e esquadrias de alumínio em Minas Gerais"* acompanhado de ficha verificável (`<dl>`) com fundação, endereço, telefone, CNPJ e público atendido.
2. **Perguntas reais como títulos e respostas diretas primeiro:** implementadas 18 perguntas em `/perguntas-frequentes/` e 2 perguntas específicas em cada uma das 8 páginas `/servicos/[slug]/`, sempre começando pela resposta objetiva antes dos detalhes.
3. **Tabelas comparativas claras:** comparativo objetivo entre **Vidro Temperado** e **Vidro Laminado** em `/perguntas-frequentes/`, facilitando extração de trechos por motores de resposta.
4. **Transparência sobre prazos e condições:** o prazo contratual padrão de 60 dias úteis é sempre contextualizado como dependente do contrato, liberação dos vãos e especificidades técnicas da obra — evitando promessas enganosas.

## 3. Pilares GEO e E-E-A-T implementados
- **Grafo de entidade único (`@id`):** todas as páginas conectam-se a `https://integrarvidros.com.br/#organization` e `https://integrarvidros.com.br/#website`, eliminando conflitos de entidade.
- **Consistência total do NAP:** o mesmo nome, endereço e telefone aparecem no rodapé global, na ficha institucional da Home, em `/sobre/`, em `/contato/`, em `/politica-de-privacidade/`, em `public/llms.txt` e nos dados estruturados JSON-LD.
- **Integridade editorial:** nenhuma avaliação falsa, prêmio inventado ou foto ilustrativa apresentada como obra real. A imagem arquitetônica da Home mantém legenda explícita *"Imagem ilustrativa"*.
- **Política transparente de crawlers de IA:** `robots.ts` libera agentes de pesquisa em tempo real (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Googlebot`, `Bingbot`) enquanto protege contra coleta indiscriminada para treinamento (`GPTBot`, `Google-Extended`, `CCBot`, `ClaudeBot`) até decisão formal da empresa.
- **Recurso complementar `llms.txt`:** criado em `public/llms.txt` exclusivamente com informações públicas, documentado como recurso experimental complementar — nunca substituto de HTML semântico, conteúdo útil e autoridade real.

## 4. Nota de honestidade técnica
Nenhuma técnica de AEO, GEO, Schema Markup ou `llms.txt` garante posicionamento ou citação automática em sistemas de IA. Elas maximizam a clareza, a verificabilidade e a rastreabilidade da entidade para avaliação algorítmica.
