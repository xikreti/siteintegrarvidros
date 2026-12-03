export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export const BRAND_MEDIA = {
  icon: {
    src: "/integrar-vidros-esquadrias-icone.png",
    width: 64,
    height: 64,
    alt: "Ícone Integrar Vidros e Esquadrias",
    caption: "Ícone institucional da Integrar Vidros e Esquadrias em Divinópolis/MG",
  },
  logo: {
    src: "/imagens/integrar-vidros-esquadrias-divinopolis-logo.png",
    width: 560,
    height: 400,
    alt: "Logotipo Integrar Vidros e Esquadrias em Divinópolis/MG",
    caption: "Logotipo oficial Integrar Vidros e Esquadrias — Divinópolis, Minas Gerais",
  },
  ogDefault: {
    src: "/imagens/integrar-vidros-esquadrias-divinopolis-mg-og.png",
    width: 1200,
    height: 630,
    alt: "Integrar Vidros e Esquadrias — Esquadrias de Alumínio em Divinópolis/MG",
    caption: "Integrar Vidros e Esquadrias — Soluções em alumínio e vidro de alto padrão desde 2011",
  },
} as const;

export const HOME_MEDIA = {
  heroSlide1: {
    src: "/imagens/esquadrias-aluminio-alto-padrao-divinopolis-mg.avif",
    width: 2000,
    height: 1333,
    alt: "Residência contemporânea com esquadrias de alumínio de alto padrão e amplos painéis de vidro em Divinópolis/MG",
    caption: "Esquadrias de alumínio de alto padrão com grandes painéis envidraçados integrados à arquitetura",
  },
  heroSlide2: {
    src: "/imagens/portas-janelas-aluminio-sob-medida-integrar-vidros.webp",
    width: 1376,
    height: 768,
    alt: "Sala integrada à paisagem por portas e janelas de alumínio piso-teto fabricadas sob medida",
    caption: "Portas e janelas de alumínio sob medida com esbeltez estrutural e ampla iluminação natural",
  },
  heroSlide3: {
    src: "/imagens/vidros-arquitetonicos-esquadrias-aluminio-divinopolis.webp",
    width: 1376,
    height: 768,
    alt: "Interior contemporâneo com guarda-corpos de vidro laminado, escada e esquadrias escuras de alumínio",
    caption: "Integração de vidro laminado, concreto e esquadrias de alumínio sob medida",
  },
  heroSlide4: {
    src: "/imagens/fachada-vidro-esquadrias-aluminio-alto-padrao-integrar.avif",
    width: 2000,
    height: 1500,
    alt: "Fachada residencial contemporânea ao entardecer com grandes vãos envidraçados e esquadrias de alumínio",
    caption: "Fachada arquitetônica com grandes vãos de vidro e esquadrias de alto padrão",
  },
  introBanner: {
    src: "/imagens/esquadrias-aluminio-vidros-arquitetonicos-minas-gerais.webp",
    width: 1600,
    height: 897,
    alt: "Pavilhão arquitetônico contemporâneo em concreto e amplos panos de vidro com esquadrias de alumínio",
    caption: "Vidros arquitetônicos e esquadrias de alumínio sob medida desenvolvidos para Minas Gerais",
  },
  metricsLeft: {
    src: "/imagens/paineis-vidro-esquadrias-aluminio-pretas-divinopolis.webp",
    width: 1440,
    height: 960,
    alt: "Residência contemporânea com grandes painéis de vidro e esquadrias de alumínio pretas integradas ao jardim",
    caption: "Esquadrias de alumínio pretas e painéis de vidro sob medida voltados para o jardim",
  },
  metricsRight: {
    src: "/imagens/residencia-esquadrias-aluminio-sob-medida-integrar.webp",
    width: 1440,
    height: 1204,
    alt: "Varanda residencial em concreto com grandes esquadrias de alumínio escuras e espelho d'água ao pôr do sol",
    caption: "Projeto residencial com esquadrias escuras de alto padrão e vista panorâmica",
  },
  placesGrandesVaos: {
    src: "/imagens/grandes-vaos-esquadrias-aluminio-linha-suprema.webp",
    width: 1920,
    height: 815,
    alt: "Sala contemporânea integrada à varanda panorâmica com grandes vãos em esquadrias de alumínio linha Suprema",
    caption: "Grandes vãos com esquadrias de alumínio de alto desempenho e abertura ampla",
  },
  placesPeleDeVidro: {
    src: "/imagens/pele-de-vidro-fachada-structural-glazing-integrar.webp",
    width: 1920,
    height: 1076,
    alt: "Fachada contemporânea em pele de vidro de pé-direito duplo com sistema Structural Glazing",
    caption: "Fachada envidraçada de pé-direito duplo com sistema Pele de Vidro Structural Glazing",
  },
  placesAreaGourmet: {
    src: "/imagens/fechamento-area-gourmet-aluminio-preto-vidro-verde.webp",
    width: 1376,
    height: 768,
    alt: "Área gourmet contemporânea com porta de correr em esquadria de alumínio preto e vidro verde integrada à piscina",
    caption: "Fechamento de área gourmet com porta em alumínio preto e vidro verde",
  },
  servicesCard1: {
    src: "/imagens/fabricacao-esquadrias-aluminio-persianas-integradas-divinopolis.webp",
    width: 1440,
    height: 956,
    alt: "Fachada residencial noturna iluminada com esquadrias de alumínio, porta pivotante e guarda-corpos de vidro",
    caption: "Fabricação e instalação de esquadrias de alumínio, portas e guarda-corpos em Divinópolis",
  },
  galleryPortasJanelas: {
    src: "/imagens/portas-janelas-aluminio-linha-suprema-persiana-integrada.webp",
    width: 1376,
    height: 768,
    alt: "Portas de correr e janelas de alumínio preto linha Suprema com persiana integrada sob medida",
    caption: "Portas e janelas linha Suprema com persiana integrada e telas mosquiteiro",
  },
  galleryPeleDeVidro: {
    src: "/imagens/pele-de-vidro-structural-glazing-fachada-corporativa.webp",
    width: 1376,
    height: 768,
    alt: "Fachada corporativa moderna em pele de vidro e Structural Glazing com vidros de controle solar",
    caption: "Fachada corporativa em pele de vidro com controle solar",
  },
  galleryPortasAcm: {
    src: "/imagens/porta-pivotante-acm-alto-padrao-integrar-vidros.webp",
    width: 1376,
    height: 768,
    alt: "Porta pivotante em ACM grafite fosco de alto padrão com puxador vertical sob medida",
    caption: "Porta pivotante em ACM de alto padrão fabricada sob medida",
  },
  galleryGuardaCorpos: {
    src: "/imagens/guarda-corpo-vidro-laminado-panoramico-integrar.webp",
    width: 1376,
    height: 768,
    alt: "Guarda-corpo panorâmico em vidro laminado com perfil de alumínio embutido em varanda contemporânea",
    caption: "Guarda-corpo panorâmico em vidro laminado com perfil embutido",
  },
  audienceResidencial: {
    src: "/imagens/porta-balcao-aluminio-persiana-integrada-residencial.webp",
    width: 796,
    height: 507,
    alt: "Suíte residencial de alto padrão com porta balcão em alumínio preto, persiana integrada e vista panorâmica",
    caption: "Porta balcão residencial com persiana integrada sob medida",
  },
  closingCta: {
    src: "/imagens/projeto-vidros-esquadrias-aluminio-divinopolis-mg.webp",
    width: 1600,
    height: 897,
    alt: "Arquitetura contemporânea minimalista com grandes painéis deslizantes em alumínio e vidro",
    caption: "Projeto arquitetônico com esquadrias de alumínio e vidros sob medida Integrar",
  },
} as const satisfies Record<string, MediaAsset>;

export const SERVICE_MEDIA = {
  "esquadrias-de-aluminio": HOME_MEDIA.heroSlide1,
  "portas-e-janelas-de-aluminio": HOME_MEDIA.galleryPortasJanelas,
  "persianas-integradas": HOME_MEDIA.audienceResidencial,
  "pele-de-vidro": HOME_MEDIA.galleryPeleDeVidro,
  "portas-em-acm": HOME_MEDIA.galleryPortasAcm,
  "guarda-corpos-de-vidro": HOME_MEDIA.galleryGuardaCorpos,
  "vidros-temperados-e-laminados": HOME_MEDIA.heroSlide3,
  "fechamento-de-area-gourmet": HOME_MEDIA.placesAreaGourmet,
  "vidros-temperados-e-area-gourmet": HOME_MEDIA.placesAreaGourmet,
} as const satisfies Record<string, MediaAsset>;
