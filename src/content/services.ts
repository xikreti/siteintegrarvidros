export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  slug: string;
  category: "esquadrias" | "vidros";
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  description: string;
  lineContext: string;
  showInNavigation?: true;
  benefits: readonly string[];
  applications: readonly string[];
  technicalFeatures: readonly string[];
  customizationOptions: readonly string[];
  relatedSlugs: readonly string[];
  whatsappMessage: string;
  faqs: readonly ServiceFaq[];
  lastModified: string;
}

export const aluminumLines = ["SUPREMA", "GOLD", "LINHA CHROMA", "LINHA PERFECTA"] as const;

export const serviceCategories = [
  {
    id: "esquadrias",
    title: "Esquadrias de alumínio",
    description:
      "Portas, janelas, persianas integradas, automação, telas mosquiteiro e portas em ACM fabricadas sob medida.",
    detail:
      "Fabricamos e instalamos esquadrias de alumínio sob medida, incluindo linha Suprema, portas e janelas de correr ou abrir, persianas integradas com opção de motorização, telas mosquiteiro e portões de alumínio para projetos residenciais e comerciais.",
  },
  {
    id: "vidros",
    title: "Vidros e fachadas arquitetônicas",
    description:
      "Pele de vidro, Structural Glazing, guarda-corpos em vidro, vidros temperados, laminados e fechamento de áreas gourmet.",
    detail:
      "Desenvolvemos soluções arquitetônicas em vidro que ampliam a entrada de luz natural, conectam ambientes e garantem segurança técnica: pele de vidro, fachadas Structural Glazing, guarda-corpos panorâmicos e fechamento de áreas gourmet.",
  },
] as const;

export const services: readonly Service[] = [
  {
    id: "esquadrias-de-aluminio",
    slug: "esquadrias-de-aluminio",
    showInNavigation: true,
    lineContext:
      "Para escolher os perfis, avaliamos as dimensões do vão, a exposição ao vento e à chuva, o tipo de abertura e o peso das folhas. Esses dados orientam a combinação de esquadria, vidro e ferragens.",
    category: "esquadrias",
    title: "Esquadrias de Alumínio Sob Medida",
    shortTitle: "Esquadrias de alumínio",
    metaTitle: "Esquadrias de Alumínio Sob Medida em Divinópolis",
    metaDescription:
      "Fabricação e instalação de esquadrias de alumínio de alto padrão e linha Suprema sob medida em Divinópolis/MG. Solicite seu orçamento com a Integrar Vidros.",
    h1: "Esquadrias de alumínio sob medida de alto padrão",
    summary:
      "Fabricação própria e instalação especializada de esquadrias de alumínio sob medida para residências, edifícios e obras comerciais.",
    description:
      "As esquadrias de alumínio sob medida da Integrar Vidros e Esquadrias são desenvolvidas para se adaptar exatamente às dimensões, ao estilo arquitetônico e ao desempenho térmico e acústico de cada vão. Trabalhamos com linhas consagradas do mercado, como a linha Suprema, além de soluções personalizadas de alto padrão.",
    benefits: [
      "Alta durabilidade e resistência à corrosão, sol e chuva sem necessidade de repinturas frequentes.",
      "Vedação eficiente contra vento, água e ruídos externos quando corretamente especificadas e instaladas.",
      "Versatilidade estética com perfis esbeltos que ampliam a área envidraçada e a entrada de luz natural.",
      "Fabricação sob medida e instalação técnica própria, garantindo esquadro, alinhamento e funcionamento suave.",
    ],
    applications: [
      "Residências contemporâneas e casas de alto padrão.",
      "Edifícios residenciais e apartamentos.",
      "Salas comerciais, clínicas, escritórios e fachadas corporativas.",
      "Reformas arquitetônicas com ampliação de vãos.",
    ],
    technicalFeatures: [
      "Perfis de alumínio dimensionados conforme o tamanho do vão e a carga de vento do projeto.",
      "Compatibilidade com vidros temperados, laminados e insulados conforme a necessidade de conforto.",
      "Linha Suprema e sistemas complementares de alto padrão com ferragens e roldanas adequadas ao peso das folhas.",
      "Instalação orientada após conferência técnica e liberação dos vãos na obra.",
    ],
    customizationOptions: [
      "Cores e acabamentos em pintura eletrostática ou anodização conforme o projeto arquitetônico.",
      "Tipologias de correr, giro, maxim-ar, basculante, pivotante e vãos integrados.",
      "Integração com persianas embutidas, motorização e telas mosquiteiro.",
    ],
    relatedSlugs: ["portas-e-janelas-de-aluminio", "persianas-integradas", "pele-de-vidro"],
    whatsappMessage:
      "Olá! Gostaria de solicitar um orçamento de esquadrias de alumínio sob medida. Conheci a Integrar Vidros através do site.",
    faqs: [
      {
        question: "Quais são as principais vantagens das esquadrias de alumínio?",
        answer:
          "As esquadrias de alumínio combinam leveza estrutural, resistência à oxidação, baixa manutenção, precisão dimensional e flexibilidade estética para projetos sob medida residenciais e comerciais.",
      },
      {
        question: "A Integrar trabalha com a linha Suprema?",
        answer:
          "Sim. Fabricamos esquadrias de alumínio na linha Suprema e em soluções personalizadas de alto padrão, definindo o sistema mais adequado conforme as medidas e exigências de cada vão.",
      },
    ],
    lastModified: "2026-12-03",
  },
  {
    id: "portas-e-janelas-de-aluminio",
    slug: "portas-e-janelas-de-aluminio",
    showInNavigation: true,
    lineContext:
      "Em portas e janelas, a escolha depende de como a folha abre, do espaço para circulação e das opções de vidro e ferragens. A compatibilidade com telas e persianas também pode influenciar a especificação.",
    category: "esquadrias",
    title: "Portas e Janelas de Alumínio",
    shortTitle: "Portas e janelas",
    metaTitle: "Portas e Janelas de Alumínio Sob Medida em Divinópolis",
    metaDescription:
      "Portas e janelas de alumínio feitas sob medida em Divinópolis e região. Opções com telas mosquiteiro, persianas integradas e automação.",
    h1: "Portas e janelas de alumínio feitas para o seu projeto",
    summary:
      "Portas de correr, portas de giro, janelas sob medida, telas mosquiteiro e portões de alumínio com design e funcionalidade.",
    description:
      "Projetamos e fabricamos portas e janelas de alumínio sob medida para conectar ambientes internos e externos com leveza, ventilação controlada e segurança. Cada abertura considera circulação, incidência solar, privacidade e integração com telas mosquiteiro ou persianas.",
    benefits: [
      "Aberturas amplas que integram salas, varandas, pátios e áreas externas.",
      "Deslizamento leve e preciso mesmo em folhas de grandes dimensões.",
      "Possibilidade de incluir tela mosquiteiro integrada sem comprometer a estética da esquadria.",
      "Acabamento alinhado à fachada e aos demais elementos metálicos da obra, incluindo portões de alumínio.",
    ],
    applications: [
      "Portas de correr para salas, varandas e integração com área de lazer.",
      "Janelas para dormitórios, suítes, cozinhas, banheiros e escritórios.",
      "Portas de serviço, acessos laterais e portões de alumínio residenciais.",
    ],
    technicalFeatures: [
      "Trilhos, vedações e escovas dimensionadas para estanqueidade e suavidade no uso diário.",
      "Vidros especificados de acordo com segurança, iluminação e privacidade de cada ambiente.",
      "Integração opcional com telas mosquiteiro removíveis ou deslizantes.",
    ],
    customizationOptions: [
      "Número de folhas e sentidos de abertura definidos segundo o layout do ambiente.",
      "Escolha de cores de perfil (como preto, grafite, branco e acabamentos amadeirados conforme disponibilidade).",
      "Combinação com persianas integradas manuais ou motorizadas.",
    ],
    relatedSlugs: ["esquadrias-de-aluminio", "persianas-integradas", "fechamento-de-area-gourmet"],
    whatsappMessage:
      "Olá! Gostaria de solicitar um orçamento de portas e janelas de alumínio sob medida. Conheci a Integrar Vidros através do site.",
    faqs: [
      {
        question: "É possível incluir tela mosquiteiro nas portas e janelas de alumínio?",
        answer:
          "Sim. As telas mosquiteiro podem ser integradas diretamente ao projeto de portas e janelas de alumínio, permitindo ventilação natural com proteção contra insetos.",
      },
      {
        question: "A Integrar fabrica portões de alumínio sob medida?",
        answer:
          "Sim. Além de portas e janelas, desenvolvemos portões de alumínio sob medida harmonizados com a linguagem arquitetônica da fachada.",
      },
    ],
    lastModified: "2026-12-03",
  },
  {
    id: "persianas-integradas",
    slug: "persianas-integradas",
    showInNavigation: true,
    lineContext:
      "A persiana integrada precisa de espaço para a caixa e as guias. Com motorização, a passagem da alimentação e o tipo de acionamento devem ser previstos junto com a esquadria.",
    category: "esquadrias",
    title: "Persianas Integradas e Automação",
    shortTitle: "Persianas integradas",
    metaTitle: "Janelas e Portas com Persiana Integrada e Motorização",
    metaDescription:
      "Janelas e portas de alumínio com persiana integrada manual ou motorizada em Divinópolis/MG. Escurecimento, conforto e automação residencial.",
    h1: "Janelas e portas com persiana integrada e automação",
    summary:
      "Controle de luminosidade, praticidade e conforto térmico com persianas integradas manuais ou motorizadas.",
    description:
      "As janelas e portas com persiana integrada reúnem a esquadria de alumínio e a esteira de recolhimento em um único conjunto compacto. Com opção de motorização e automação, oferecem controle preciso da luz natural e praticidade no dia a dia de dormitórios e suítes.",
    benefits: [
      "Escurecimento eficiente de quartos e suítes, reduzindo a necessidade de cortinas pesadas.",
      "Controle gradual de entrada de luz e ventilação sem ocupar espaço interno extra.",
      "Opção de acionamento motorizado por controle remoto, interruptor ou integração com automação residencial.",
      "Visual limpo na fachada e no interior do ambiente.",
    ],
    applications: [
      "Dormitórios e suítes residenciais.",
      "Home theaters e salas com controle de luminosidade.",
      "Portas-balcão voltadas para sacadas, varandas e jardins.",
    ],
    technicalFeatures: [
      "Caixa de persiana integrada ao conjunto da esquadria de alumínio sob medida.",
      "Palhetas desenvolvidas para recolhimento suave e bloqueio eficiente de luz.",
      "Preparação técnica para motorização elétrica e integração com sistemas de automação.",
    ],
    customizationOptions: [
      "Acionamento manual ou persiana motorizada com controle individual ou por grupos.",
      "Integração com folha de tela mosquiteiro na mesma esquadria.",
      "Pintura no mesmo padrão de cor dos perfis de alumínio da obra.",
    ],
    relatedSlugs: ["portas-e-janelas-de-aluminio", "esquadrias-de-aluminio", "vidros-temperados-e-laminados"],
    whatsappMessage:
      "Olá! Gostaria de solicitar um orçamento de janelas ou portas com persiana integrada e automação. Conheci a Integrar Vidros através do site.",
    faqs: [
      {
        question: "Como funciona uma janela com persiana integrada?",
        answer:
          "A persiana fica acoplada diretamente à estrutura da janela de alumínio e desliza em guias próprias, recolhendo-se em uma caixa superior integrada ao conjunto.",
      },
      {
        question: "É possível automatizar uma persiana integrada?",
        answer:
          "Sim. A persiana integrada pode ser fornecida com motorização elétrica, acionada por interruptor, controle remoto ou integrada a sistemas de automação residencial.",
      },
    ],
    lastModified: "2026-12-03",
  },
  {
    id: "pele-de-vidro",
    slug: "pele-de-vidro",
    showInNavigation: true,
    lineContext:
      "Em fachadas, essas linhas podem compor portas e janelas complementares. A pele de vidro e o Structural Glazing exigem sistema de fachada, ancoragens e fixação do vidro dimensionados para o projeto.",
    category: "vidros",
    title: "Pele de Vidro e Fachadas Structural Glazing",
    shortTitle: "Pele de vidro e fachadas",
    metaTitle: "Pele de Vidro e Fachadas Structural Glazing em Divinópolis",
    metaDescription:
      "Projetos e instalação de pele de vidro, fachadas de vidro e Structural Glazing em Divinópolis e Minas Gerais. Soluções arquitetônicas de alto padrão.",
    h1: "Pele de vidro e fachadas Structural Glazing",
    summary:
      "Fachadas arquitetônicas em vidro com estética contemporânea, leveza visual e desempenho técnico para obras residenciais e comerciais.",
    description:
      "A pele de vidro e o sistema Structural Glazing transformam a fachada de edifícios, estabelecimentos comerciais e residências contemporâneas ao criar superfícies contínuas de vidro com estrutura de alumínio oculta ou discreta. A Integrar executa medição, fabricação sob medida e instalação especializada.",
    benefits: [
      "Estética arquitetônica moderna e limpa, com forte valorização do imóvel.",
      "Aproveitamento inteligente de iluminação natural aliado a vidros de controle solar.",
      "Conforto térmico e redução da incidência de calor quando especificada com vidros adequados.",
      "Integração harmoniosa com aberturas maxim-ar ocultas na própria fachada.",
    ],
    applications: [
      "Edifícios comerciais, corporativos e clínicas.",
      "Fachadas de lojas, concessionárias e empreendimentos de alto padrão.",
      "Pé-direito duplo e fachadas contemporâneas em residências.",
    ],
    technicalFeatures: [
      "Estrutura de alumínio dimensionada para grandes vãos e estabilidade estrutural.",
      "Sistema Structural Glazing com colagem estrutural dos vidros nos quadros de alumínio.",
      "Compatibilidade com vidros laminados, refletivos e de controle solar conforme orientação da fachada.",
    ],
    customizationOptions: [
      "Escolha de tonalidade e desempenho solar do vidro conforme a insolação do projeto.",
      "Integração de módulos fixos e folhas projetantes (maxim-ar) no mesmo plano visual.",
      "Compatibilização técnica com o projeto arquitetônico e estrutural.",
    ],
    relatedSlugs: ["vidros-temperados-e-laminados", "esquadrias-de-aluminio", "guarda-corpos-de-vidro"],
    whatsappMessage:
      "Olá! Gostaria de solicitar um orçamento de pele de vidro ou fachada Structural Glazing. Conheci a Integrar Vidros através do site.",
    faqs: [
      {
        question: "Qual a diferença entre pele de vidro e Structural Glazing?",
        answer:
          "Pele de vidro é o conceito geral de fachada envidraçada contínua que envolve a estrutura do edifício. Structural Glazing refere-se especificamente à técnica em que o vidro é fixado por colagem estrutural aos quadros de alumínio, mantendo os perfis ocultos pelo lado externo.",
      },
      {
        question: "A pele de vidro pode ser usada em residências?",
        answer:
          "Sim. Além de edifícios comerciais, a pele de vidro é muito utilizada em residências de alto padrão, especialmente em fachadas com pé-direito duplo e escadas.",
      },
    ],
    lastModified: "2026-12-03",
  },
  {
    id: "portas-em-acm",
    slug: "portas-em-acm",
    showInNavigation: true,
    lineContext:
      "Ao combinar a porta ACM com as esquadrias do entorno, podemos coordenar a cor e o alinhamento dos perfis. A estrutura da porta, o painel e as ferragens são especificados conforme o vão e o peso da folha.",
    category: "esquadrias",
    title: "Portas ACM sob medida",
    shortTitle: "Portas em ACM",
    metaTitle: "Portas em ACM Sob Medida de Alto Padrão em Divinópolis",
    metaDescription:
      "Fabricação e instalação de portas de entrada em ACM sob medida em Divinópolis/MG. Resistência às intempéries, design contemporâneo e acabamento de precisão.",
    h1: "Portas em ACM sob medida para entradas marcantes",
    summary:
      "Portas arquitetônicas revestidas em alumínio composto (ACM) com alta resistência ao tempo e visual contemporâneo.",
    description:
      "As portas em ACM (Alumínio Composto) unem presença arquitetônica, estabilidade dimensional e resistência ao sol e à chuva — sendo ideais para entradas principais de residências e empreendimentos de alto padrão, inclusive em grandes formatos e sistemas pivotantes.",
    benefits: [
      "Alta resistência às intempéries sem empenar, descascar ou exigir envernizamento constante.",
      "Presença estética imponente com opções de grandes dimensões e acabamento uniforme.",
      "Possibilidade de integrar puxadores, frisos, visores em vidro e fechaduras eletrônicas.",
      "Fácil limpeza e conservação ao longo dos anos.",
    ],
    applications: [
      "Portas principais de residências de alto padrão.",
      "Halls de entrada de edifícios residenciais e corporativos.",
      "Acessos de clínicas, escritórios e espaços comerciais.",
    ],
    technicalFeatures: [
      "Estrutura metálica em alumínio revestida com chapas de ACM de acabamento arquitetônico.",
      "Sistemas pivotantes ou de giro dimensionados conforme peso e altura da folha.",
      "Preparação para fechaduras convencionais ou fechaduras digitais.",
    ],
    customizationOptions: [
      "Acabamentos lisos, foscos, metálicos ou amadeirados conforme a paleta da fachada.",
      "Medidas sob medida, inclusive folhas com altura diferenciada.",
      "Integração com bandeiras fixas, painéis laterais e fechaduras eletrônicas.",
    ],
    relatedSlugs: ["esquadrias-de-aluminio", "portas-e-janelas-de-aluminio", "pele-de-vidro"],
    whatsappMessage:
      "Olá! Gostaria de solicitar um orçamento de porta em ACM sob medida. Conheci a Integrar Vidros através do site.",
    faqs: [
      {
        question: "O que é uma porta em ACM?",
        answer:
          "É uma porta fabricada com estrutura de alumínio e revestimento em chapas de alumínio composto (ACM), oferecendo visual sofisticado, leveza e excelente resistência ao sol e à chuva.",
      },
      {
        question: "Portas em ACM aceitam fechadura eletrônica?",
        answer:
          "Sim. A porta em ACM pode ser preparada sob medida para receber fechaduras digitais ou eletrônicas definidas no projeto.",
      },
    ],
    lastModified: "2026-12-03",
  },
  {
    id: "guarda-corpos-de-vidro",
    slug: "guarda-corpos-de-vidro",
    showInNavigation: true,
    lineContext:
      "Nos vãos próximos ao guarda-corpo, os perfis das portas e janelas podem ter acabamento coordenado com o conjunto. A proteção contra quedas exige especificação própria do vidro, das fixações e da base de apoio.",
    category: "vidros",
    title: "Guarda-Corpos em Vidros e Panorâmicos",
    shortTitle: "Guarda-corpos em vidro",
    metaTitle: "Guarda-Corpo de Vidro e Panorâmico em Divinópolis",
    metaDescription:
      "Guarda-corpos em vidro e guarda-corpos panorâmicos sob medida em Divinópolis/MG. Segurança normativa, transparência e acabamento arquitetônico.",
    h1: "Guarda-corpos em vidro com segurança e leveza visual",
    summary:
      "Guarda-corpos panorâmicos e sistemas em vidro e alumínio para sacadas, escadas, mezaninos e varandas.",
    description:
      "Os guarda-corpos em vidro protegem sacadas, varandas, escadas e mezaninos sem bloquear a vista nem a iluminação natural. A Integrar projeta e instala guarda-corpos panorâmicos e com perfis de alumínio seguindo critérios técnicos rigorosos de segurança e fixação.",
    benefits: [
      "Transparência que preserva a vista panorâmica e amplia visualmente os espaços.",
      "Especificação orientada por segurança com vidros laminados ou temperados laminados.",
      "Acabamento limpo e resistente para áreas internas e externas.",
      "Harmonização com o tom das esquadrias de alumínio da residência ou edifício.",
    ],
    applications: [
      "Sacadas, varandas e terraços panorâmicos.",
      "Escadas internas e passarelas arquitetônicas.",
      "Mezaninos residenciais e ambientes corporativos.",
    ],
    technicalFeatures: [
      "Utilização de vidros de segurança adequados à função de guarda-corpo (como vidro laminado ou temperado laminado).",
      "Sistemas de fixação em perfil embutido, torres/botões ou montantes de alumínio conforme o projeto.",
      "Medição precisa em obra após definição dos níveis de piso e revestimentos.",
    ],
    customizationOptions: [
      "Modelo panorâmico (visão limpa) ou com corrimão superior em alumínio.",
      "Vidro incolor, extra clear, verde ou fumê conforme a arquitetura.",
      "Acabamento dos perfis compatível com as demais esquadrias.",
    ],
    relatedSlugs: ["vidros-temperados-e-laminados", "fechamento-de-area-gourmet", "pele-de-vidro"],
    whatsappMessage:
      "Olá! Gostaria de solicitar um orçamento de guarda-corpo em vidro. Conheci a Integrar Vidros através do site.",
    faqs: [
      {
        question: "Qual vidro é recomendado para guarda-corpo?",
        answer:
          "Para guarda-corpos, a especificação técnica exige vidros de segurança laminados ou temperados laminados, pois mantêm os fragmentos presos à película interna em caso de quebra.",
      },
      {
        question: "O que é um guarda-corpo panorâmico?",
        answer:
          "É o modelo que reduz ao mínimo as interferências metálicas na linha de visão, priorizando fixações discretas e chapas contínuas de vidro para valorizar a paisagem.",
      },
    ],
    lastModified: "2026-12-03",
  },
  {
    id: "vidros-temperados-e-laminados",
    slug: "vidros-temperados-e-laminados",
    lineContext:
      "Quando o vidro é instalado em uma esquadria, as dimensões, a espessura e o peso da chapa precisam ser compatíveis com os perfis e as ferragens. A função do vidro orienta a escolha do tipo de segurança.",
    category: "vidros",
    title: "Vidros Temperados e Laminados",
    shortTitle: "Vidros temperados e laminados",
    metaTitle: "Vidros Temperados e Laminados Sob Medida em Divinópolis",
    metaDescription:
      "Fornecimento e instalação de vidros temperados e laminados sob medida em Divinópolis/MG para esquadrias, fachadas, divisórias e projetos arquitetônicos.",
    h1: "Vidros temperados e laminados para arquitetura",
    summary:
      "Especificação e instalação de vidros de segurança temperados e laminados conforme a aplicação de cada ambiente.",
    description:
      "Escolher o vidro correto faz toda a diferença na segurança, no conforto acústico, na proteção contra raios UV e na durabilidade do projeto. Na Integrar, orientamos e fornecemos vidros temperados, laminados e combinações sob medida para esquadrias, fachadas, divisórias e áreas de convivência.",
    benefits: [
      "Vidro temperado: elevada resistência mecânica e térmica para portas, janelas e fechamentos.",
      "Vidro laminado: película interna que retém fragmentos em caso de quebra, melhora o isolamento acústico e filtra radiação UV.",
      "Especificação técnica alinhada ao uso real do espaço — sem subdimensionar segurança.",
      "Integração perfeita com perfis de alumínio e ferragens sob medida.",
    ],
    applications: [
      "Esquadrias de alumínio, portas e janelas residenciais e comerciais.",
      "Guarda-corpos, fachadas, coberturas e vãos com exigência de segurança.",
      "Divisórias de ambientes, fechamentos e projetos arquitetônicos personalizados.",
    ],
    technicalFeatures: [
      "Vidro temperado submetido a tratamento térmico para aumentar a resistência a impactos.",
      "Vidro laminado composto por duas ou mais lâminas unidas por película de alta aderência (como PVB).",
      "Possibilidade de vidro temperado laminado em aplicações que demandam máxima resistência e retenção.",
    ],
    customizationOptions: [
      "Espessuras definidas conforme dimensões do vão e normas aplicáveis.",
      "Tonalidades incolor, fumê, verde, refletivo ou controle solar.",
      "Aplicação integrada em projetos completos de esquadrias e fachadas.",
    ],
    relatedSlugs: ["vidros-temperados-e-area-gourmet", "guarda-corpos-de-vidro", "pele-de-vidro"],
    whatsappMessage:
      "Olá! Gostaria de solicitar um orçamento de vidros temperados ou laminados sob medida. Conheci a Integrar Vidros através do site.",
    faqs: [
      {
        question: "Qual a diferença entre vidro temperado e vidro laminado?",
        answer:
          "O vidro temperado passa por têmpera térmica para ganhar alta resistência mecânica e, ao quebrar, fragmenta-se em pequenos pedaços menos cortantes. Já o vidro laminado une duas chapas com uma película interna que mantém os cacos presos em caso de ruptura, além de oferecer melhor desempenho acústico e proteção UV.",
      },
      {
        question: "Quando usar vidro laminado em vez de temperado?",
        answer:
          "O vidro laminado (ou temperado laminado) é indispensável em guarda-corpos, fachadas e coberturas, além de ser muito indicado quando se busca maior conforto acústico e proteção contra desbotamento de móveis.",
      },
    ],
    lastModified: "2026-12-03",
  },
  {
    id: "fechamento-de-area-gourmet",
    slug: "fechamento-de-area-gourmet",
    lineContext:
      "No fechamento de áreas gourmet, largura do vão, espaço para recolher as folhas e exposição à chuva ajudam a definir perfis, trilhos e vedações. As medidas também orientam a escolha do vidro.",
    category: "vidros",
    title: "Fechamento de Área Gourmet",
    shortTitle: "Fechamento de área gourmet",
    metaTitle: "Fechamento de Área Gourmet em Vidro e Alumínio em Divinópolis",
    metaDescription:
      "Fechamento de áreas gourmet e varandas com esquadrias de alumínio e vidro sob medida em Divinópolis/MG. Integre lazer, conforto e proteção.",
    h1: "Fechamento de área gourmet sob medida",
    summary:
      "Portas amplas em alumínio e vidro para integrar a área gourmet ao jardim ou protegê-la contra chuva e vento.",
    description:
      "O fechamento de área gourmet permite aproveitar o espaço de convivência durante o ano inteiro. Com grandes folhas deslizantes ou sistemas sob medida em alumínio e vidro, você abre totalmente o ambiente nos dias ensolarados e protege o espaço em dias de vento ou chuva.",
    benefits: [
      "Integração total entre espaço gourmet, piscina, quintal ou jardim.",
      "Proteção eficiente contra chuva, vento, poeira e variações climáticas.",
      "Aproveitamento da luz natural mantendo a transparência e o visual aberto.",
      "Facilidade de abertura e fechamento no uso cotidiano com ferragens resistentes.",
    ],
    applications: [
      "Áreas gourmet residenciais e espaços de lazer.",
      "Varandas integradas e espaços de convivência em apartamentos e casas.",
      "Ambientes de recepção em clubes, restaurantes e espaços comerciais.",
    ],
    technicalFeatures: [
      "Sistemas multi-folhas de correr ou recolhimento sob medida conforme a largura do vão.",
      "Perfis de alumínio com pintura resistente e trilhos projetados para circulação confortável.",
      "Vidros de segurança temperados ou laminados dimensionados ao tamanho das folhas.",
    ],
    customizationOptions: [
      "Abertura central, lateral ou em canto livre conforme o projeto estrutural.",
      "Acabamento dos perfis coordenado com as demais esquadrias da residência.",
      "Opção de integração com telas mosquiteiro ou portas de passagem rápida.",
    ],
    relatedSlugs: ["vidros-temperados-e-area-gourmet", "portas-e-janelas-de-aluminio", "guarda-corpos-de-vidro"],
    whatsappMessage:
      "Olá! Gostaria de solicitar um orçamento para fechamento de área gourmet. Conheci a Integrar Vidros através do site.",
    faqs: [
      {
        question: "Qual o melhor sistema para fechar uma área gourmet?",
        answer:
          "Depende do tamanho do vão e do quanto você deseja abrir o ambiente. Portas de correr em alumínio com múltiplas folhas e grandes painéis de vidro são uma das soluções mais versáteis por unirem vedação, resistência e abertura ampla.",
      },
      {
        question: "O fechamento de área gourmet reduz o vento e a chuva?",
        answer:
          "Sim. Quando fabricado sob medida com perfis e vedações adequados, o fechamento protege o mobiliário e permite usar a área gourmet com conforto mesmo em dias chuvosos.",
      },
    ],
    lastModified: "2026-12-03",
  },
  {
    id: "vidros-temperados-e-area-gourmet",
    slug: "vidros-temperados-e-area-gourmet",
    category: "vidros",
    showInNavigation: true,
    title: "Vidros Temperados e Área Gourmet",
    shortTitle: "Vidros e fechamento de área gourmet",
    metaTitle: "Vidros Temperados e Área Gourmet em Divinópolis",
    metaDescription:
      "Vidros temperados sob medida e fechamento de áreas gourmet em Divinópolis/MG. Conheça opções de abertura, esquadrias e vidros de segurança.",
    h1: "Vidros temperados e fechamento de área gourmet",
    summary:
      "Fornecimento e instalação de vidros sob medida para portas, divisórias e fechamentos, com soluções em vidro e alumínio para áreas gourmet em Divinópolis/MG e região.",
    description:
      "Um fechamento envidraçado permite conectar a área gourmet à varanda ou ao jardim e proteger o ambiente em dias de chuva e vento. A Integrar avalia o que precisa abrir, os pontos de passagem e as condições do local para propor um sistema compatível com o uso diário.",
    lineContext:
      "Quando o fechamento utiliza esquadrias, comparamos os perfis conforme a abertura desejada, o peso das folhas e a exposição do vão. A indicação do vidro considera a aplicação de cada painel e os requisitos de segurança.",
    benefits: [
      "Entrada de luz natural com visão para o jardim, a varanda ou a piscina.",
      "Aberturas planejadas de acordo com a circulação e a posição dos móveis.",
      "Proteção contra vento e chuva conforme o sistema de fechamento especificado.",
    ],
    applications: [
      "Fechamentos de áreas gourmet, varandas e espaços de convivência.",
      "Portas de passagem e painéis fixos de vidro conforme as condições do vão.",
      "Divisórias envidraçadas em ambientes residenciais e comerciais.",
    ],
    technicalFeatures: [
      "Definição das folhas, trilhos e vedações a partir das dimensões do vão e do espaço de manobra.",
      "Seleção de vidro de segurança conforme a função, a posição e a exposição de cada painel.",
      "Conferência de níveis do piso, apoios e espaço para abertura antes da fabricação.",
    ],
    customizationOptions: [
      "Posição dos painéis fixos e folhas móveis de acordo com o acesso ao ambiente.",
      "Acabamento dos perfis coordenado com as esquadrias próximas.",
      "Opções de vidro avaliadas conforme a privacidade, a iluminação e o uso do espaço.",
    ],
    relatedSlugs: ["vidros-temperados-e-laminados", "fechamento-de-area-gourmet", "portas-e-janelas-de-aluminio"],
    whatsappMessage:
      "Olá! Gostaria de solicitar um orçamento de vidros sob medida ou fechamento de área gourmet.",
    faqs: [
      {
        question: "Dá para fechar a área gourmet e manter uma passagem ampla?",
        answer:
          "Sim. A largura livre depende do tamanho do vão e de como as folhas se recolhem. A posição dos painéis fixos, o espaço junto às paredes e a circulação ajudam a definir a melhor configuração.",
      },
      {
        question: "Todos os painéis da área gourmet podem ser de vidro temperado?",
        answer:
          "Depende da função de cada painel. A posição, os apoios e os requisitos de segurança determinam se o vidro temperado, laminado ou outra composição é indicada.",
      },
      {
        question: "O que enviar para orçar um fechamento de área gourmet?",
        answer:
          "Informe a cidade da obra e envie fotos, largura e altura aproximadas do vão e o tipo de abertura desejado. Se houver projeto, o PDF ajuda na análise técnica.",
      },
    ],
    lastModified: "2026-12-03",
  },
];

export const serviceNavigation = services
  .filter((service) => service.showInNavigation)
  .map(({ slug, title }) => ({ label: title, href: `/servicos/${slug}/` }));

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(slugs: readonly string[]): Service[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((service): service is Service => Boolean(service));
}
