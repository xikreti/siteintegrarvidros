export interface FaqItem {
  id: string;
  category: "institucional" | "produtos" | "orcamento";
  question: string;
  answer: string;
}

export const faqs: readonly FaqItem[] = [
  {
    id: "o-que-faz",
    category: "institucional",
    question: "O que a Integrar Vidros e Esquadrias faz?",
    answer:
      "A Integrar Vidros e Esquadrias fabrica, comercializa e instala esquadrias de alumínio sob medida e soluções arquitetônicas em vidro de alto padrão, incluindo portas e janelas de alumínio, persianas integradas, pele de vidro, fachadas Structural Glazing, portas em ACM, guarda-corpos em vidro e fechamento de áreas gourmet.",
  },
  {
    id: "onde-fica",
    category: "institucional",
    question: "Onde fica localizada a Integrar Vidros?",
    answer:
      "Nossa sede está localizada na Rua Rio de Janeiro, 2901, bairro Rancho Alegre, em Divinópolis, Minas Gerais (CEP 35502-456).",
  },
  {
    id: "desde-quando",
    category: "institucional",
    question: "Desde quando a empresa atua no mercado?",
    answer:
      "A Integrar Vidros e Esquadrias atua no mercado desde 31 de outubro de 2011, somando mais de uma década de experiência em fabricação sob medida e instalação especializada.",
  },
  {
    id: "fabrica-sob-medida",
    category: "produtos",
    question: "A Integrar fabrica esquadrias de alumínio sob medida?",
    answer:
      "Sim. Todas as esquadrias são fabricadas sob medida de acordo com o projeto arquitetônico e a conferência técnica dos vãos na obra, atendendo residências, edifícios e estabelecimentos comerciais.",
  },
  {
    id: "realiza-instalacao",
    category: "produtos",
    question: "A empresa realiza a instalação das esquadrias?",
    answer:
      "Sim. Realizamos tanto a fabricação quanto a instalação especializada das esquadrias de alumínio, portas em ACM, guarda-corpos e fachadas de vidro.",
  },
  {
    id: "tipos-esquadrias",
    category: "produtos",
    question: "Quais tipos de esquadrias são comercializados?",
    answer:
      "Comercializamos esquadrias de alumínio de alto padrão e linha Suprema sob medida, incluindo portas de correr e giro, janelas sob medida, janelas e portas com persiana integrada, persianas motorizadas, telas mosquiteiro, portões de alumínio e portas em ACM.",
  },
  {
    id: "persiana-integrada",
    category: "produtos",
    question: "O que é uma janela com persiana integrada?",
    answer:
      "É uma janela de alumínio que possui uma persiana embutida na própria estrutura, recolhida em uma caixa integrada ao conjunto. Ela permite controlar luminosidade e ventilação com praticidade e acabamento limpo.",
  },
  {
    id: "automatizar-persiana",
    category: "produtos",
    question: "É possível automatizar uma persiana integrada?",
    answer:
      "Sim. As persianas integradas podem receber motorização elétrica para acionamento por interruptor, controle remoto ou integração com sistemas de automação residencial.",
  },
  {
    id: "pele-de-vidro",
    category: "produtos",
    question: "O que é pele de vidro?",
    answer:
      "Pele de vidro é um sistema de fachada envidraçada contínua sustentada por estrutura de alumínio, que cria um visual arquitetônico limpo, moderno e com ótimo aproveitamento da iluminação natural.",
  },
  {
    id: "diferenca-pele-structural",
    category: "produtos",
    question: "Qual a diferença entre pele de vidro e Structural Glazing?",
    answer:
      "Pele de vidro é o termo amplo para fachadas envidraçadas contínuas. Structural Glazing é o método construtivo em que os vidros são colados estruturalmente aos quadros de alumínio, deixando os perfis ocultos na face externa da fachada.",
  },
  {
    id: "portas-acm",
    category: "produtos",
    question: "O que são portas em ACM?",
    answer:
      "São portas estruturadas em alumínio e revestidas com chapas de alumínio composto (ACM). Destacam-se pela alta durabilidade ao sol e à chuva, estabilidade dimensional e estética contemporânea para entradas principais.",
  },
  {
    id: "beneficios-aluminio",
    category: "produtos",
    question: "Quais são os benefícios das esquadrias de alumínio?",
    answer:
      "As esquadrias de alumínio oferecem alta resistência à corrosão, baixa manutenção, excelente vedação, versatilidade de cores e perfis esbeltos que permitem grandes vãos envidraçados.",
  },
  {
    id: "atende-arquitetos",
    category: "institucional",
    question: "A Integrar atende arquitetos e engenheiros?",
    answer:
      "Sim. Trabalhamos em parceria com arquitetos e engenheiros desde a análise do projeto arquitetônico até a especificação técnica de linhas, vidros, aberturas e instalação final na obra.",
  },
  {
    id: "atende-construtoras",
    category: "institucional",
    question: "A empresa atende construtoras?",
    answer:
      "Sim. Atendemos construtoras e incorporadoras em obras residenciais, edifícios e empreendimentos comerciais, com planejamento alinhado ao cronograma de liberação de vãos.",
  },
  {
    id: "como-solicitar-orcamento",
    category: "orcamento",
    question: "Como solicitar um orçamento?",
    answer:
      "Você pode solicitar um orçamento pela página de contato, enviando as informações do seu projeto, ou ligar diretamente para o telefone comercial (37) 3214-3574 informando a cidade da obra, os produtos desejados e as medidas ou projeto arquitetônico.",
  },
  {
    id: "enviar-pdf",
    category: "orcamento",
    question: "Posso enviar meu projeto arquitetônico em PDF?",
    answer:
      "Sim. Enviar o projeto arquitetônico em PDF ou imagens com as medidas aproximadas dos vãos agiliza a análise técnica e torna o orçamento mais preciso.",
  },
  {
    id: "prazo-fabricacao",
    category: "orcamento",
    question: "Qual é o prazo para fabricação e instalação?",
    answer:
      "O prazo contratual padrão de referência é de 60 dias úteis, podendo variar conforme as condições previstas em contrato, a liberação dos vãos na obra e as especificidades técnicas de cada projeto.",
  },
  {
    id: "cidades-atendidas",
    category: "orcamento",
    question: "Quais cidades são atendidas?",
    answer:
      "Nossa atuação principal concentra-se em Divinópolis/MG e cidades da região centro-oeste e metropolitana de Minas Gerais, avaliando cada projeto conforme escopo e viabilidade logística.",
  },
];

export const featuredFaqs = faqs.slice(0, 6);
