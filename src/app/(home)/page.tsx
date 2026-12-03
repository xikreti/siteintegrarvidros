import Link from "next/link";
import { HomeIcon } from "@/components/home/home-icons";
import { HomeInteractions } from "@/components/home/home-interactions";
import { JsonLd } from "@/components/json-ld";
import { company } from "@/content/company";
import { BRAND_MEDIA, HOME_MEDIA } from "@/content/media";
import { buildFaqSchema, buildGraph, buildWebPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const homeTitle = "Esquadrias de Alumínio em Divinópolis | Integrar Vidros";
const homeDescription =
  "Fabricação e instalação de esquadrias de alumínio, pele de vidro, portas em ACM e guarda-corpos. Soluções sob medida em Divinópolis/MG desde 2011.";

export const metadata = pageMetadata(homeTitle, homeDescription, "/", { absoluteTitle: true });

const homeFaqs = [
  {
    id: "localizacao-atendimento",
    category: "Atendimento e região" as const,
    question: "Onde fica localizada a Integrar Vidros e quais cidades atende?",
    answer:
      "Nossa sede fica na Rua Rio de Janeiro, 2901, bairro Rancho Alegre, em Divinópolis/MG (CEP 35502-456), com atuação principal em Divinópolis e cidades da região em Minas Gerais conforme o escopo da obra.",
  },
  {
    id: "fabricacao-instalacao-sob-medida",
    category: "Atendimento e região" as const,
    question: "A Integrar fabrica e instala esquadrias de alumínio sob medida?",
    answer:
      "Sim. Desde 2011 fabricamos sob medida e executamos a instalação especializada de esquadrias de alumínio de alto padrão, linha Suprema, portas em ACM, guarda-corpos e fachadas de vidro.",
  },
  {
    id: "diferenca-pele-vidro-structural-glazing",
    category: "Produtos e sistemas" as const,
    question: "Qual a diferença entre pele de vidro e Structural Glazing?",
    answer:
      "Pele de vidro é o conceito geral de fachada envidraçada contínua sustentada por estrutura de alumínio. Structural Glazing é a técnica em que os vidros são colados estruturalmente aos quadros, mantendo os perfis ocultos na face externa.",
  },
  {
    id: "automacao-persiana-integrada",
    category: "Produtos e sistemas" as const,
    question: "É possível automatizar janelas e portas com persiana integrada?",
    answer:
      "Sim. As persianas integradas podem receber motorização elétrica para acionamento por interruptor, controle remoto ou integração com automação residencial.",
  },
  {
    id: "prazo-fabricacao-instalacao",
    category: "Orçamento e prazos" as const,
    question: "Qual é o prazo para fabricação e instalação?",
    answer:
      "O prazo contratual padrão de referência é de 60 dias úteis, podendo variar conforme as condições previstas em contrato, a liberação dos vãos na obra e as especificidades de cada projeto.",
  },
  {
    id: "envio-projeto-pdf",
    category: "Orçamento e prazos" as const,
    question: "Posso enviar meu projeto arquitetônico em PDF para orçamento?",
    answer:
      "Sim. Enviar o projeto em PDF ou fotos com as medidas aproximadas dos vãos na página de contato agiliza a análise técnica e torna o orçamento mais preciso.",
  },
];

export default function HomePage() {
  const homeSchema = buildGraph([
    buildWebPageSchema({
      path: "/",
      name: homeTitle,
      description: homeDescription,
      primaryImage: HOME_MEDIA.heroSlide1,
    }),
    buildFaqSchema(homeFaqs),
  ]);

  return (
    <>
      <link
        rel="preload"
        as="image"
        href={HOME_MEDIA.heroSlide1.src}
        fetchPriority="high"
      />
      <JsonLd data={homeSchema} />
      <HomeInteractions />

      {/* Loading screen */}
      <div
        id="loader"
        className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#062e34] text-white transition-all duration-1000 ease-out"
        aria-hidden="true"
      >
        <div className="overflow-hidden">
          <p
            id="loaderWord"
            className="translate-y-full text-2xl font-medium tracking-[-0.04em] text-[#e3fff7] transition-transform duration-700 ease-out sm:text-3xl"
          >
            INTEGRAR
          </p>
        </div>
        <div className="mt-4 h-px w-40 overflow-hidden bg-[#437075]/50">
          <div id="loaderRule" className="h-full w-0 bg-[#99f5e9] transition-[width] duration-[1200ms] ease-out" />
        </div>
      </div>

      {/* Custom cursor */}
      <div
        id="cursor"
        className="pointer-events-none fixed left-0 top-0 z-[120] hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 mix-blend-difference transition-[width,height,opacity] duration-300 lg:block"
        aria-hidden="true"
      />

      {/* Navigation */}
      <header id="nav" className="nav-on-hero fixed inset-x-0 top-0 z-50 border-b border-transparent transition-all duration-500">
        <nav className="mx-auto flex h-[4.875rem] w-[91.5vw] items-center justify-between" aria-label="Navegação principal">
          <a href="#home" className="interactive flex items-center gap-3" aria-label="Integrar Vidros e Esquadrias, início">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BRAND_MEDIA.logo.src} width={38} height={27} alt="" className="h-7 w-auto" />
            <span className="flex flex-col leading-none">
              <span className="nav-brand-text text-sm font-semibold tracking-[-0.03em] text-[#090b0c] transition-colors duration-300">
                Integrar
              </span>
              <span className="nav-brand-text text-[0.65rem] font-normal tracking-[0.06em] text-[#405654] opacity-80 transition-colors duration-300">
                Vidros e Esquadrias
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/servicos/"
              className="nav-link interactive text-xs font-medium uppercase tracking-[0.12rem] text-[#405654] transition-colors hover:text-[#06454d]"
            >
              Serviços
            </Link>
            <Link
              href="/sobre/"
              className="nav-link interactive text-xs font-medium uppercase tracking-[0.12rem] text-[#405654] transition-colors hover:text-[#06454d]"
            >
              Sobre
            </Link>
            <Link
              href="/perguntas-frequentes/"
              className="nav-link interactive text-xs font-medium uppercase tracking-[0.12rem] text-[#405654] transition-colors hover:text-[#06454d]"
            >
              Perguntas frequentes
            </Link>
            <Link
              href="/contato/"
              className="nav-link interactive text-xs font-medium uppercase tracking-[0.12rem] text-[#405654] transition-colors hover:text-[#06454d]"
            >
              Contato
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/contato/"
              className="interactive group flex items-center gap-3 rounded-full bg-[#06454d] py-1.5 pl-4 pr-1.5 text-xs font-medium uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#062e34] sm:pl-5"
            >
              <span className="hidden sm:inline">Solicitar orçamento</span>
              <span className="sm:hidden">Orçamento</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#99f5e9] text-[#062e34]">
                <HomeIcon name="arrow-right-up" size={18} className="transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </Link>

            <button
              id="mobileMenuBtn"
              type="button"
              className="nav-mobile-btn flex h-11 w-11 items-center justify-center rounded-full border border-[#71978d] bg-[#f5f5f2]/85 text-[#06454d] backdrop-blur-md transition-colors duration-300 md:hidden"
              aria-expanded="false"
              aria-controls="mobileMenu"
              aria-label="Abrir menu"
            >
              <span id="mobileIconOpen" className="inline-flex">
                <HomeIcon name="hamburger" size={20} />
              </span>
              <span id="mobileIconClose" className="hidden">
                <HomeIcon name="close-circle" size={20} />
              </span>
            </button>
          </div>
        </nav>

        {/* Navegação móvel responsiva */}
        <div
          id="mobileMenu"
          className="hidden border-t border-[#ccd8d2] bg-[#f5f5f2]/95 px-[4.25vw] py-6 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-5">
            <Link
              href="/servicos/"
              className="mobile-nav-link text-xs font-medium uppercase tracking-[0.13rem] text-[#405654] transition-colors hover:text-[#06454d]"
            >
              Serviços
            </Link>
            <Link
              href="/sobre/"
              className="mobile-nav-link text-xs font-medium uppercase tracking-[0.13rem] text-[#405654] transition-colors hover:text-[#06454d]"
            >
              Sobre
            </Link>
            <Link
              href="/perguntas-frequentes/"
              className="mobile-nav-link text-xs font-medium uppercase tracking-[0.13rem] text-[#405654] transition-colors hover:text-[#06454d]"
            >
              Perguntas frequentes
            </Link>
            <Link
              href="/contato/"
              className="mobile-nav-link text-xs font-medium uppercase tracking-[0.13rem] text-[#405654] transition-colors hover:text-[#06454d]"
            >
              Contato
            </Link>
            <Link
              href="/contato/"
              className="mobile-nav-link text-xs font-semibold uppercase tracking-[0.13rem] text-[#06454d]"
            >
              Solicitar orçamento
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero: Integrar Vidros e Esquadrias hybrid scroll + looping slider */}
        <div id="home">
          <section
            id="fly"
            role="region"
            aria-roledescription="carrossel"
            aria-label="Destaques Integrar Vidros e Esquadrias"
          >
            <div className="fly-progress" aria-hidden="true">
              <span className="fly-progress-fill" id="flyProgress" />
            </div>

            <div className="layer" id="L0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.heroSlide1.src}
                width={HOME_MEDIA.heroSlide1.width}
                height={HOME_MEDIA.heroSlide1.height}
                fetchPriority="high"
                decoding="sync"
                alt={HOME_MEDIA.heroSlide1.alt}
              />
            </div>
            <div className="layer" id="L1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.heroSlide2.src}
                width={HOME_MEDIA.heroSlide2.width}
                height={HOME_MEDIA.heroSlide2.height}
                loading="lazy"
                decoding="async"
                alt={HOME_MEDIA.heroSlide2.alt}
              />
            </div>
            <div className="layer" id="L2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.heroSlide3.src}
                width={HOME_MEDIA.heroSlide3.width}
                height={HOME_MEDIA.heroSlide3.height}
                loading="lazy"
                decoding="async"
                alt={HOME_MEDIA.heroSlide3.alt}
              />
            </div>
            <div className="layer" id="L3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.heroSlide4.src}
                width={HOME_MEDIA.heroSlide4.width}
                height={HOME_MEDIA.heroSlide4.height}
                loading="lazy"
                decoding="async"
                alt={HOME_MEDIA.heroSlide4.alt}
              />
            </div>

            {/* Slide 1 (H1 principal para SEO & AEO) */}
            <div className="fly-slide is-active" id="S0">
              <p className="fly-eyebrow">Desde 2011 · Qualidade e sofisticação</p>
              <h1 className="fly-title">Esquadrias de alumínio de alto padrão em Divinópolis e região</h1>
              <p className="fly-desc">
                Fabricamos e instalamos esquadrias de alumínio e vidros sob medida, integrando design, tecnologia e
                sofisticação a projetos residenciais e comerciais.
              </p>
              <div className="fly-actions">
                <a href="#contact" className="interactive fly-btn fly-btn--primary">
                  Solicitar orçamento
                </a>
                <a href="#services" className="interactive fly-btn fly-btn--secondary">
                  Conheça nossas soluções
                </a>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="fly-slide" id="S1">
              <p className="fly-eyebrow">Conforto · Design · Funcionalidade</p>
              <h2 className="fly-title">Portas e janelas de alumínio feitas para o seu projeto</h2>
              <p className="fly-desc">
                Esquadrias sob medida, persianas integradas, motorização, telas mosquiteiro e soluções que valorizam seus
                ambientes com elegância e funcionalidade.
              </p>
              <div className="fly-actions">
                <a href="#contact" className="interactive fly-btn fly-btn--primary">
                  Personalize seu projeto
                </a>
                <a href="#gallery" className="interactive fly-btn fly-btn--secondary">
                  Conheça nossos produtos
                </a>
              </div>
            </div>

            {/* Slide 3 */}
            <div className="fly-slide" id="S2">
              <p className="fly-eyebrow">Experiência que transforma projetos</p>
              <h2 className="fly-title">Mais de 15 anos integrando vidro, alumínio e arquitetura</h2>
              <p className="fly-desc">
                Desde 2011, desenvolvemos soluções em esquadrias de alumínio, portas em ACM, guarda-corpos e vidros, com
                fabricação sob medida e instalação especializada.
              </p>
              <div className="fly-actions">
                <a href="#contact" className="interactive fly-btn fly-btn--primary">
                  Solicitar orçamento
                </a>
                <a href="#places" className="interactive fly-btn fly-btn--secondary">
                  Conheça nossas obras
                </a>
              </div>
            </div>

            {/* Slide 4 */}
            <div className="fly-slide" id="S3">
              <p className="fly-eyebrow">Vidros · Fachadas · Alto padrão</p>
              <h2 className="fly-title">Vidros arquitetônicos e grandes vãos sob medida</h2>
              <p className="fly-desc">
                Fachadas em pele de vidro, guarda-corpos e fechamento de ambientes com conforto térmico, isolamento
                acústico e acabamento técnico de precisão.
              </p>
              <div className="fly-actions">
                <a href="#contact" className="interactive fly-btn fly-btn--primary">
                  Solicitar orçamento
                </a>
                <a href="#places" className="interactive fly-btn fly-btn--secondary">
                  Ver projetos
                </a>
              </div>
            </div>

            {/* Controles acessíveis do carrossel */}
            <div className="fly-controls" role="group" aria-label="Controles do carrossel">
              <button type="button" id="flyPrev" className="interactive fly-ctrl-btn" aria-label="Slide anterior">
                <HomeIcon name="alt-arrow-left" size={16} />
              </button>
              <div className="fly-dots" role="group" aria-label="Selecionar slide">
                <button
                  type="button"
                  className="interactive fly-dot is-active"
                  data-slide-to="0"
                  aria-label="Ir para slide 1 de 4"
                  aria-current="true"
                />
                <button
                  type="button"
                  className="interactive fly-dot"
                  data-slide-to="1"
                  aria-label="Ir para slide 2 de 4"
                />
                <button
                  type="button"
                  className="interactive fly-dot"
                  data-slide-to="2"
                  aria-label="Ir para slide 3 de 4"
                />
                <button
                  type="button"
                  className="interactive fly-dot"
                  data-slide-to="3"
                  aria-label="Ir para slide 4 de 4"
                />
              </div>
              <button type="button" id="flyNext" className="interactive fly-ctrl-btn" aria-label="Próximo slide">
                <HomeIcon name="alt-arrow-right" size={16} />
              </button>
              <button
                type="button"
                id="flyPause"
                className="interactive fly-ctrl-btn"
                aria-label="Pausar rotação automática"
                aria-pressed="false"
              >
                <span id="flyIconPause" className="inline-flex">
                  <HomeIcon name="pause" size={15} />
                </span>
                <span id="flyIconPlay" className="hidden">
                  <HomeIcon name="play" size={15} />
                </span>
              </button>
            </div>

            <a href="#intro" className="interactive scrollcue" aria-label="Role para baixo para ver mais conteúdo">
              <span>Role para baixo</span>
              <span className="scrollcue-icon" aria-hidden="true">
                <HomeIcon name="arrow-down" size={14} />
              </span>
            </a>
          </section>
        </div>

        {/* Seção 2: Institucional SEO, AEO & GEO */}
        <section
          className="relative min-h-[100svh] overflow-hidden bg-[#e4eee9] lg:min-h-[118vh]"
          id="intro"
          aria-labelledby="especialistas-mg"
        >
          <div id="particles" className="pointer-events-none absolute inset-0 z-[2] opacity-50" aria-hidden="true" />

          <div className="relative z-10 mx-auto flex w-[91.5vw] flex-col items-center pb-[44vh] pt-[13vh] text-center md:pb-[52vh] lg:pt-[14vh]">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16rem] text-[#06454d]">
              Integrar Vidros e Esquadrias · Divinópolis/MG · Desde 2011
            </p>

            <h2
              id="especialistas-mg"
              className="max-w-5xl text-[clamp(2.35rem,5.2vw,5.4rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-[#090b0c]"
            >
              Especialistas em vidros e esquadrias
              <br />
              <span className="font-accent font-normal italic text-[#06454d]">de alumínio em Minas Gerais.</span>
            </h2>

            <div className="mt-7 max-w-3xl space-y-3 text-sm font-normal leading-6 text-[#405654] sm:text-base sm:leading-7">
              <p>
                A <strong className="font-semibold text-[#090b0c]">Integrar Vidros e Esquadrias</strong> é especializada
                na fabricação, comercialização e instalação de esquadrias de alumínio e soluções arquitetônicas em vidro,
                localizada em Divinópolis, Minas Gerais. Desde 2011, desenvolvemos projetos sob medida para residências,
                edifícios e estabelecimentos comerciais, atendendo clientes, arquitetos, engenheiros e construtoras.
              </p>
              <p>
                Nosso portfólio reúne esquadrias de alumínio de alto padrão, portas e janelas sob medida, persianas
                integradas, pele de vidro, fachadas Structural Glazing, portas em ACM e guarda-corpos em vidro — unindo
                experiência, conhecimento técnico, design e funcionalidade.
              </p>
            </div>

            <div className="mt-7 flex items-center justify-center">
              <Link
                href="/contato/"
                className="interactive group flex items-center gap-4 rounded-full bg-[#06454d] py-2 pl-6 pr-2 text-xs font-medium uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#062e34]"
              >
                Solicitar orçamento
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#99f5e9] text-[#062e34]">
                  <HomeIcon name="arrow-right-up" size={18} className="transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>
            </div>
          </div>

          <div
            id="heroImage"
            className="absolute bottom-[-8vh] left-1/2 z-0 h-[54vh] w-[120vw] -translate-x-1/2 overflow-hidden md:h-[62vh] md:w-[92vw]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HOME_MEDIA.introBanner.src}
              width={HOME_MEDIA.introBanner.width}
              height={HOME_MEDIA.introBanner.height}
              loading="lazy"
              alt={HOME_MEDIA.introBanner.alt}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="pointer-events-none absolute -bottom-[12vh] left-[-10vw] z-[5] h-[34vh] w-[75vw] rounded-full bg-[#f5f5f2]/80 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-[14vh] right-[-16vw] z-[5] h-[40vh] w-[85vw] rounded-full bg-[#f5f5f2]/85 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-[18vh] left-[25vw] z-[5] h-[36vh] w-[60vw] rounded-full bg-[#f5f5f2]/90 blur-3xl" />
        </section>

        {/* Seção 3: Estrutura Própria & Números Verificáveis */}
        <section className="mx-auto w-[89vw] py-28 sm:py-36 lg:w-[91.5vw] lg:py-40" aria-labelledby="estrutura-integrar">
          <div className="reveal grid gap-10 lg:grid-cols-[1.55fr_0.85fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-5 bg-[#06454d]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16rem] text-[#06454d]">
                  Autoridade e estrutura própria
                </p>
              </div>
              <h2
                id="estrutura-integrar"
                className="max-w-4xl text-4xl font-medium leading-[0.96] tracking-[-0.055em] text-[#090b0c] sm:text-6xl lg:text-7xl"
              >
                Fabricação sob medida com precisão industrial.
              </h2>
            </div>
            <div className="max-w-md space-y-3 text-sm leading-6 text-[#405654] lg:justify-self-end">
              <p>
                Com sede na Rua Rio de Janeiro, 2901 (Rancho Alegre, Divinópolis/MG · CNPJ 14.543.739/0001-54),
                controlamos cada etapa do projeto à instalação final.
              </p>
              <p>
                Cada vão é medido em obra e executado conforme a especificação técnica de desempenho, vedação e
                acabamento arquitetônico.
              </p>
            </div>
          </div>

          <div className="reveal mt-20 grid min-h-[20rem] overflow-hidden rounded-2xl border border-[#ccd8d2] md:grid-cols-[1.1fr_2fr_1.1fr]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HOME_MEDIA.metricsLeft.src}
              width={HOME_MEDIA.metricsLeft.width}
              height={HOME_MEDIA.metricsLeft.height}
              loading="lazy"
              alt={HOME_MEDIA.metricsLeft.alt}
              className="hidden h-full w-full object-cover md:block"
            />
            <div id="metrics" className="divide-y divide-[#437075]/60 bg-[#062e34] px-7 text-white sm:px-12">
              <div className="flex h-1/3 items-center justify-between gap-4 py-6 md:py-0">
                <strong className="metric text-4xl font-medium tracking-[-0.06em] text-[#99f5e9]" data-target="2011" data-suffix="">
                  2011
                </strong>
                <span className="text-right text-xs font-medium uppercase tracking-[0.14rem] text-[#d5f3ee]/85">
                  Fundação em Divinópolis/MG
                </span>
              </div>
              <div className="flex h-1/3 items-center justify-between gap-4 py-6 md:py-0">
                <strong className="metric text-4xl font-medium tracking-[-0.06em] text-[#99f5e9]" data-target="15" data-suffix="+">
                  15+
                </strong>
                <span className="text-right text-xs font-medium uppercase tracking-[0.14rem] text-[#d5f3ee]/85">
                  Anos de atuação sob medida
                </span>
              </div>
              <div className="flex h-1/3 items-center justify-between gap-4 py-6 md:py-0">
                <strong
                  className="metric text-4xl font-medium tracking-[-0.06em] text-[#99f5e9]"
                  data-prefix="+"
                  data-target="1"
                  data-suffix=" mil"
                >
                  +1 mil
                </strong>
                <span className="text-right text-xs font-medium uppercase tracking-[0.14rem] text-[#d5f3ee]/85">
                  Obras entregues
                </span>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HOME_MEDIA.metricsRight.src}
              width={HOME_MEDIA.metricsRight.width}
              height={HOME_MEDIA.metricsRight.height}
              loading="lazy"
              alt={HOME_MEDIA.metricsRight.alt}
              className="h-72 w-full object-cover md:h-full"
            />
          </div>
        </section>

        {/* Manifesto */}
        <section
          id="approach"
          className="relative flex min-h-[78vh] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#ffffff_0%,#f5f5f2_68%)] px-[5.5vw] text-center lg:min-h-[88vh]"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[15vh] w-[115vw] -translate-x-1/2 -translate-y-1/2 -rotate-12 bg-[#e4eee9]/80 blur-3xl" />
          <p className="reveal relative max-w-5xl text-4xl font-medium leading-[1.06] tracking-[-0.05em] text-[#090b0c] sm:text-5xl lg:text-6xl">
            Na Integrar, vidros e esquadrias sob medida unem{" "}
            <span className="font-accent font-normal italic text-[#06454d]">qualidade e modernidade</span> para dar
            forma a ambientes com <span className="font-accent font-normal italic text-[#06454d]">segurança.</span>
          </p>
        </section>

        {/* Aplicações em destaque (Sticky cards) */}
        <section id="places" className="bg-[#dce8e0] pb-36 pt-24">
          <div className="mx-auto w-[91.5vw]">
            <div className="reveal mb-24 grid gap-8 lg:grid-cols-2 lg:items-end">
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-5 bg-[#06454d]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16rem] text-[#06454d]">
                    Aplicações arquitetônicas
                  </p>
                </div>
                <h2 className="text-5xl font-medium leading-[0.94] tracking-[-0.06em] text-[#090b0c] sm:text-7xl">
                  Projetadas em torno
                  <br />
                  da sua obra.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#405654] lg:justify-self-end">
                Três frentes de aplicação onde esquadrias de alumínio e vidros de alto padrão transformam o conforto, a
                iluminação e a valorização do imóvel.
              </p>
            </div>

            <article className="property-card sticky top-[4.875rem] h-[72vh] overflow-hidden rounded-t-2xl border border-[#4f756d]/60 bg-[#062e34] md:h-[82vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.placesGrandesVaos.src}
                width={HOME_MEDIA.placesGrandesVaos.width}
                height={HOME_MEDIA.placesGrandesVaos.height}
                loading="lazy"
                alt={HOME_MEDIA.placesGrandesVaos.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04242a]/85 via-[#062e34]/25 to-[#062e34]/20" />
              <div className="absolute inset-x-0 top-[47%] flex -translate-y-1/2 flex-col items-center px-4 text-center text-white">
                <p className="mb-5 text-xs font-medium uppercase tracking-[0.18rem] text-[#b9f2e7]">
                  Residencial · Linha Suprema e Alto Padrão
                </p>
                <h3 className="text-5xl font-medium leading-none tracking-[-0.065em] sm:text-8xl">Grandes Vãos</h3>
                <Link
                  href="/servicos/esquadrias-de-aluminio/"
                  className="interactive group mt-7 flex items-center gap-3 rounded-full bg-[#f5f5f2]/95 py-1.5 pl-5 pr-1.5 text-xs font-medium uppercase tracking-wider text-[#062e34] transition-colors hover:bg-white"
                >
                  Ver esquadrias sob medida
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06454d] text-[#99f5e9]">
                    <HomeIcon name="arrow-right-up" size={17} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </Link>
              </div>
            </article>

            <article className="property-card sticky top-[9rem] mt-[8vh] h-[72vh] overflow-hidden rounded-t-2xl border border-[#4f756d]/60 bg-[#124d52] md:h-[82vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.placesPeleDeVidro.src}
                width={HOME_MEDIA.placesPeleDeVidro.width}
                height={HOME_MEDIA.placesPeleDeVidro.height}
                loading="lazy"
                alt={HOME_MEDIA.placesPeleDeVidro.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04242a]/85 via-[#062e34]/25 to-[#062e34]/25" />
              <div className="absolute inset-x-0 top-[47%] flex -translate-y-1/2 flex-col items-center px-4 text-center text-white">
                <p className="mb-5 text-xs font-medium uppercase tracking-[0.18rem] text-[#b9f2e7]">
                  Fachadas · Structural Glazing
                </p>
                <h3 className="text-5xl font-medium leading-none tracking-[-0.065em] sm:text-8xl">Pele de Vidro</h3>
                <Link
                  href="/servicos/pele-de-vidro/"
                  className="interactive group mt-7 flex items-center gap-3 rounded-full bg-[#f5f5f2]/95 py-1.5 pl-5 pr-1.5 text-xs font-medium uppercase tracking-wider text-[#062e34] transition-colors hover:bg-white"
                >
                  Conhecer fachadas
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06454d] text-[#99f5e9]">
                    <HomeIcon name="arrow-right-up" size={17} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </Link>
              </div>
            </article>

            <article className="property-card sticky top-[13rem] mt-[8vh] h-[72vh] overflow-hidden rounded-t-2xl border border-[#4f756d]/60 bg-[#1a5f60] md:h-[82vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.placesAreaGourmet.src}
                width={HOME_MEDIA.placesAreaGourmet.width}
                height={HOME_MEDIA.placesAreaGourmet.height}
                loading="lazy"
                alt={HOME_MEDIA.placesAreaGourmet.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04242a]/85 via-[#062e34]/25 to-[#062e34]/20" />
              <div className="absolute inset-x-0 top-[47%] flex -translate-y-1/2 flex-col items-center px-4 text-center text-white">
                <p className="mb-5 text-xs font-medium uppercase tracking-[0.18rem] text-[#b9f2e7]">
                  Integração · Conforto e Lazer
                </p>
                <h3 className="text-5xl font-medium leading-none tracking-[-0.065em] sm:text-8xl">Áreas Gourmet</h3>
                <Link
                  href="/servicos/fechamento-de-area-gourmet/"
                  className="interactive group mt-7 flex items-center gap-3 rounded-full bg-[#f5f5f2]/95 py-1.5 pl-5 pr-1.5 text-xs font-medium uppercase tracking-wider text-[#062e34] transition-colors hover:bg-white"
                >
                  Ver fechamentos
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06454d] text-[#99f5e9]">
                    <HomeIcon name="arrow-right-up" size={17} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Serviços */}
        <section id="services" className="mx-auto w-[89vw] py-28 lg:w-[91.5vw] lg:py-40">
          <div className="reveal mb-16 flex items-end justify-between gap-8">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-5 bg-[#06454d]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16rem] text-[#06454d]">O que fazemos</p>
              </div>
              <h2 className="text-5xl font-medium leading-[0.94] tracking-[-0.06em] text-[#090b0c] sm:text-7xl">
                Da especificação
                <br />
                à instalação.
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm leading-6 text-[#405654] md:block">
              Fabricação própria sob medida em Divinópolis/MG e acompanhamento técnico completo para sua obra.
            </p>
          </div>

          <div className="grid gap-3 lg:min-h-[37rem] lg:grid-cols-[2.3fr_1fr_1fr]">
            <article className="interactive group relative min-h-[34rem] overflow-hidden rounded-xl border border-[#437075]/40 bg-[#062e34] p-7 text-white">
              <span className="absolute right-7 top-4 text-7xl font-light tracking-[-0.08em] text-[#99f5e9]/20">01</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.servicesCard1.src}
                width={HOME_MEDIA.servicesCard1.width}
                height={HOME_MEDIA.servicesCard1.height}
                loading="lazy"
                alt={HOME_MEDIA.servicesCard1.alt}
                className="absolute left-[12%] top-[14%] h-[52%] w-[72%] rotate-[-4deg] rounded-lg border-2 border-[#aae3d1] object-cover shadow-2xl transition-transform duration-500 group-hover:-translate-y-3 group-hover:rotate-[-6deg]"
              />
              <div className="absolute bottom-7 left-7 right-7">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.16rem] text-[#99f5e9]">
                  Esquadrias de alumínio sob medida
                </p>
                <h3 className="max-w-xl text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
                  Linha Suprema, portas, janelas, persianas integradas, motorização e telas mosquiteiro.
                </h3>
              </div>
            </article>

            <article className="interactive relative min-h-[20rem] rounded-xl border border-[#ccd8d2] bg-[#e7ede7] p-7 lg:min-h-0">
              <span className="absolute right-6 top-4 text-6xl font-light tracking-[-0.08em] text-[#06454d]/15">02</span>
              <div className="absolute bottom-7 left-7 right-7">
                <HomeIcon name="layers" size={32} className="mb-8 text-[#06454d]" />
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16rem] text-[#06454d]">
                  Vidros e fachadas
                </p>
                <h3 className="text-2xl font-medium leading-tight tracking-[-0.04em] text-[#090b0c]">
                  Pele de vidro, Structural Glazing, guarda-corpos panorâmicos e vidros temperados e laminados.
                </h3>
              </div>
            </article>

            <article className="interactive relative min-h-[20rem] rounded-xl border border-[#ccd8d2] bg-[#d9e8de] p-7 lg:min-h-0">
              <span className="absolute right-6 top-4 text-6xl font-light tracking-[-0.08em] text-[#06454d]/15">03</span>
              <div className="absolute bottom-7 left-7 right-7">
                <HomeIcon name="shield-check" size={32} className="mb-8 text-[#06454d]" />
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16rem] text-[#06454d]">
                  Portas em ACM e acabamento
                </p>
                <h3 className="text-2xl font-medium leading-tight tracking-[-0.04em] text-[#090b0c]">
                  Entradas marcantes em ACM, portões de alumínio e instalação especializada.
                </h3>
              </div>
            </article>
          </div>
        </section>

        {/* Catálogo visual de produtos com Tilt 3D */}
        <section id="gallery" className="mx-auto w-[89vw] pb-36 lg:w-[91.5vw]">
          <div className="reveal mb-14 flex items-center justify-between">
            <h2 className="text-4xl font-medium tracking-[-0.05em] text-[#090b0c] sm:text-5xl">
              Principais soluções sob medida
            </h2>
            <Link
              href="/servicos/"
              className="interactive hidden items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#06454d] transition-colors hover:text-[#062e34] md:flex"
            >
              Ver todas as soluções
              <HomeIcon name="arrow-right" size={18} />
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <Link
              href="/servicos/portas-e-janelas-de-aluminio/"
              className="tilt interactive relative block h-[26rem] overflow-hidden rounded-2xl border border-[#ccd8d2]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.galleryPortasJanelas.src}
                width={HOME_MEDIA.galleryPortasJanelas.width}
                height={HOME_MEDIA.galleryPortasJanelas.height}
                loading="lazy"
                alt={HOME_MEDIA.galleryPortasJanelas.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04242a]/85 via-transparent to-[#062e34]/10" />
              <span className="absolute right-5 top-5 rounded-full border border-[#99f5e9]/30 bg-[#062e34]/55 px-4 py-2 text-xs uppercase tracking-wider text-[#e3fff7] backdrop-blur-md">
                Esquadrias
              </span>
              <div className="absolute bottom-0 flex w-full items-end justify-between p-6 text-white">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">Portas e Janelas</h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-[#b9f2e7]/80">
                    Linha Suprema · Persianas integradas · Telas
                  </p>
                </div>
                <p className="text-sm font-medium text-[#99f5e9]">Ver detalhes →</p>
              </div>
            </Link>

            <Link
              href="/servicos/pele-de-vidro/"
              className="tilt interactive relative block h-[26rem] overflow-hidden rounded-2xl border border-[#ccd8d2]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.galleryPeleDeVidro.src}
                width={HOME_MEDIA.galleryPeleDeVidro.width}
                height={HOME_MEDIA.galleryPeleDeVidro.height}
                loading="lazy"
                alt={HOME_MEDIA.galleryPeleDeVidro.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04242a]/85 via-transparent to-[#062e34]/10" />
              <span className="absolute right-5 top-5 rounded-full border border-[#99f5e9]/30 bg-[#062e34]/55 px-4 py-2 text-xs uppercase tracking-wider text-[#e3fff7] backdrop-blur-md">
                Fachadas
              </span>
              <div className="absolute bottom-0 flex w-full items-end justify-between p-6 text-white">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">Pele de Vidro</h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-[#b9f2e7]/80">
                    Structural Glazing · Controle Solar
                  </p>
                </div>
                <p className="text-sm font-medium text-[#99f5e9]">Ver detalhes →</p>
              </div>
            </Link>

            <Link
              href="/servicos/portas-em-acm/"
              className="tilt interactive relative block h-[26rem] overflow-hidden rounded-2xl border border-[#ccd8d2]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.galleryPortasAcm.src}
                width={HOME_MEDIA.galleryPortasAcm.width}
                height={HOME_MEDIA.galleryPortasAcm.height}
                loading="lazy"
                alt={HOME_MEDIA.galleryPortasAcm.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04242a]/85 via-transparent to-[#062e34]/10" />
              <span className="absolute right-5 top-5 rounded-full border border-[#99f5e9]/30 bg-[#062e34]/55 px-4 py-2 text-xs uppercase tracking-wider text-[#e3fff7] backdrop-blur-md">
                Entradas
              </span>
              <div className="absolute bottom-0 flex w-full items-end justify-between p-6 text-white">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">Portas em ACM</h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-[#b9f2e7]/80">
                    Pivotantes · Alta resistência ao tempo
                  </p>
                </div>
                <p className="text-sm font-medium text-[#99f5e9]">Ver detalhes →</p>
              </div>
            </Link>

            <Link
              href="/servicos/guarda-corpos-de-vidro/"
              className="tilt interactive relative block h-[26rem] overflow-hidden rounded-2xl border border-[#ccd8d2]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.galleryGuardaCorpos.src}
                width={HOME_MEDIA.galleryGuardaCorpos.width}
                height={HOME_MEDIA.galleryGuardaCorpos.height}
                loading="lazy"
                alt={HOME_MEDIA.galleryGuardaCorpos.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04242a]/85 via-transparent to-[#062e34]/10" />
              <span className="absolute right-5 top-5 rounded-full border border-[#99f5e9]/30 bg-[#062e34]/55 px-4 py-2 text-xs uppercase tracking-wider text-[#e3fff7] backdrop-blur-md">
                Segurança
              </span>
              <div className="absolute bottom-0 flex w-full items-end justify-between p-6 text-white">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">Guarda-Corpos</h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-[#b9f2e7]/80">Vidro Laminado · Panorâmico</p>
                </div>
                <p className="text-sm font-medium text-[#99f5e9]">Ver detalhes →</p>
              </div>
            </Link>
          </div>
        </section>

        {/* Timeline: Processo de fabricação e instalação */}
        <section className="bg-[#062e34] py-28 text-white lg:py-40">
          <div className="mx-auto w-[89vw] lg:w-[91.5vw]">
            <div className="reveal mb-24 grid gap-10 lg:grid-cols-2">
              <div>
                <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16rem] text-[#99f5e9]">
                  Processo sob medida
                </p>
                <h2 className="text-5xl font-medium leading-[0.94] tracking-[-0.06em] sm:text-7xl">
                  Como sua obra acontece.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#d5f3ee]/80 lg:self-end lg:justify-self-end">
                Acompanhamento técnico do projeto arquitetônico à instalação final em Divinópolis e Minas Gerais.
              </p>
            </div>

            <div>
              <article className="reveal grid gap-5 border-t border-[#437075]/60 py-9 md:grid-cols-[0.45fr_1fr_1fr]">
                <span className="font-accent text-4xl italic text-[#99f5e9]/80">01</span>
                <h3 className="text-3xl font-normal tracking-[-0.04em]">Análise do projeto</h3>
                <p className="max-w-md text-sm leading-6 text-[#d5f3ee]/75">
                  Avaliamos o projeto arquitetônico em PDF ou as medidas aproximadas para definir perfis, vidros,
                  aberturas e acabamento sob medida.
                </p>
              </article>
              <article className="reveal grid gap-5 border-t border-[#437075]/60 py-9 md:grid-cols-[0.45fr_1fr_1fr]">
                <span className="font-accent text-4xl italic text-[#99f5e9]/80">02</span>
                <h3 className="text-3xl font-normal tracking-[-0.04em]">Medição técnica</h3>
                <p className="max-w-md text-sm leading-6 text-[#d5f3ee]/75">
                  Com os vãos liberados na obra, nossa equipe realiza conferência detalhada de medidas, esquadro e níveis
                  antes da produção.
                </p>
              </article>
              <article className="reveal grid gap-5 border-t border-[#437075]/60 py-9 md:grid-cols-[0.45fr_1fr_1fr]">
                <span className="font-accent text-4xl italic text-[#99f5e9]/80">03</span>
                <h3 className="text-3xl font-normal tracking-[-0.04em]">Fabricação própria</h3>
                <p className="max-w-md text-sm leading-6 text-[#d5f3ee]/75">
                  Produzimos esquadrias de alumínio, portas em ACM e soluções em vidro em nossa indústria no bairro
                  Rancho Alegre, em Divinópolis/MG.
                </p>
              </article>
              <article className="reveal grid gap-5 border-y border-[#437075]/60 py-9 md:grid-cols-[0.45fr_1fr_1fr]">
                <span className="font-accent text-4xl italic text-[#99f5e9]/80">04</span>
                <h3 className="text-3xl font-normal tracking-[-0.04em]">Instalação especializada</h3>
                <p className="max-w-md text-sm leading-6 text-[#d5f3ee]/75">
                  Montagem técnica, vedação, regulagem de folhas e automação com acabamento preciso e foco em
                  durabilidade.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Quem atendemos */}
        <section className="mx-auto w-[89vw] py-28 lg:w-[91.5vw] lg:py-40">
          <div className="reveal mb-16 text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16rem] text-[#06454d]">Parceria técnica</p>
            <h2 className="text-5xl font-medium tracking-[-0.06em] text-[#090b0c] sm:text-7xl">
              Para quem projetamos e fabricamos.
            </h2>
          </div>

          <div className="grid gap-3 lg:grid-cols-3">
            <article className="reveal flex min-h-[24rem] flex-col justify-between rounded-xl border border-[#ccd8d2] bg-[#e7ede7] p-7">
              <p className="text-2xl font-normal leading-snug tracking-[-0.035em] text-[#090b0c]">
                Compatibilização técnica de vãos, perfis esbeltos, pele de vidro e detalhamento fiel à intenção estética
                do projeto arquitetônico.
              </p>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b9d4cc] text-xs font-semibold text-[#062e34]">
                  ARQ
                </span>
                <div>
                  <p className="text-sm font-medium text-[#090b0c]">Arquitetos e Engenheiros</p>
                  <p className="text-xs text-[#405654]">Especificação técnica e suporte à obra</p>
                </div>
              </div>
            </article>

            <article className="reveal flex min-h-[24rem] flex-col justify-between rounded-xl border border-[#ccd8d2] bg-[#d9e8de] p-7">
              <p className="text-2xl font-normal leading-snug tracking-[-0.035em] text-[#090b0c]">
                Planejamento industrial e instalação sincronizados ao cronograma de liberação de vãos em edifícios, lojas
                e empreendimentos comerciais.
              </p>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9fc5ba] text-xs font-semibold text-[#062e34]">
                  OBR
                </span>
                <div>
                  <p className="text-sm font-medium text-[#090b0c]">Construtoras e Incorporadoras</p>
                  <p className="text-xs text-[#405654]">Obras residenciais e corporativas</p>
                </div>
              </div>
            </article>

            <article className="reveal relative flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-xl border border-[#4f756d]/50 p-7 text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.audienceResidencial.src}
                width={HOME_MEDIA.audienceResidencial.width}
                height={HOME_MEDIA.audienceResidencial.height}
                loading="lazy"
                alt={HOME_MEDIA.audienceResidencial.alt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#04242a]/75 via-[#04242a]/30 to-[#04242a]/80" />
              <p className="relative text-2xl font-normal leading-snug tracking-[-0.035em]">
                Orientação clara para escolher vidros, persianas integradas, automação e fechamentos de área gourmet com
                segurança e elegância.
              </p>
              <div className="relative flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#99f5e9]/20 text-xs font-semibold text-[#99f5e9] backdrop-blur-md">
                  RES
                </span>
                <div>
                  <p className="text-sm font-medium">Clientes Residenciais</p>
                  <p className="text-xs text-[#d5f3ee]/80">Casas, reformas e alto padrão</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Frentes de atendimento */}
        <section className="bg-[#e7ede7] py-28 lg:py-40">
          <div className="mx-auto w-[89vw] lg:w-[91.5vw]">
            <div className="reveal mb-20 max-w-2xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16rem] text-[#06454d]">
                Frentes de atendimento
              </p>
              <h2 className="text-5xl font-medium leading-[0.94] tracking-[-0.06em] text-[#090b0c] sm:text-7xl">
                Um projeto moldado à sua obra.
              </h2>
            </div>

            <div className="grid gap-3 lg:grid-cols-3 lg:items-start">
              <article className="reveal flex min-h-[29rem] flex-col rounded-2xl border border-[#ccd8d2] bg-[#f5f5f2] p-7">
                <p className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14rem] text-[#06454d]">
                  <span className="h-px w-5 bg-[#06454d]" />
                  Residencial
                </p>
                <p className="text-5xl font-medium tracking-[-0.05em] text-[#090b0c]">Sob medida</p>
                <p className="mt-3 text-sm text-[#405654]">Para reformas, ambientes específicos e áreas de lazer.</p>
                <ul className="mt-10 space-y-4 text-sm text-[#405654]">
                  <li className="flex gap-3">
                    <HomeIcon name="check-circle" size={18} className="shrink-0 text-[#06454d]" />
                    Portas e janelas linha Suprema
                  </li>
                  <li className="flex gap-3">
                    <HomeIcon name="check-circle" size={18} className="shrink-0 text-[#06454d]" />
                    Persianas integradas e telas mosquiteiro
                  </li>
                  <li className="flex gap-3">
                    <HomeIcon name="check-circle" size={18} className="shrink-0 text-[#06454d]" />
                    Fechamento de área gourmet e portões
                  </li>
                </ul>
                <Link
                  href="/contato/"
                  className="interactive mt-auto flex items-center justify-between rounded-full border border-[#06454d]/30 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#06454d] transition-colors hover:bg-[#06454d] hover:text-white"
                >
                  Solicitar orçamento
                  <HomeIcon name="arrow-right" size={18} />
                </Link>
              </article>

              <article className="reveal flex min-h-[29rem] flex-col rounded-2xl border border-[#437075]/50 bg-[#062e34] p-7 text-white lg:-translate-y-5">
                <p className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14rem] text-[#99f5e9]">
                  <span className="h-px w-5 bg-[#99f5e9]" />
                  Alto padrão integral
                </p>
                <p className="text-5xl font-medium tracking-[-0.05em]">Obra completa</p>
                <p className="mt-3 text-sm text-[#d5f3ee]/75">
                  Integração total de esquadrias, portas e vidros no mesmo padrão visual.
                </p>
                <ul className="mt-10 space-y-4 text-sm text-[#e0eeea]">
                  <li className="flex gap-3">
                    <HomeIcon name="check-circle" size={18} className="shrink-0 text-[#99f5e9]" />
                    Esquadrias de alto padrão e automação
                  </li>
                  <li className="flex gap-3">
                    <HomeIcon name="check-circle" size={18} className="shrink-0 text-[#99f5e9]" />
                    Portas principais em ACM sob medida
                  </li>
                  <li className="flex gap-3">
                    <HomeIcon name="check-circle" size={18} className="shrink-0 text-[#99f5e9]" />
                    Guarda-corpos panorâmicos e pele de vidro
                  </li>
                  <li className="flex gap-3">
                    <HomeIcon name="check-circle" size={18} className="shrink-0 text-[#99f5e9]" />
                    Medição técnica e instalação especializada
                  </li>
                </ul>
                <Link
                  href="/contato/"
                  className="interactive mt-auto flex items-center justify-between rounded-full bg-[#99f5e9] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#062e34] transition-colors hover:bg-white"
                >
                  Enviar projeto em PDF
                  <HomeIcon name="arrow-right" size={18} />
                </Link>
              </article>

              <article className="reveal flex min-h-[29rem] flex-col rounded-2xl border border-[#ccd8d2] bg-[#f5f5f2] p-7">
                <p className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14rem] text-[#06454d]">
                  <span className="h-px w-5 bg-[#06454d]" />
                  Comercial e Construtoras
                </p>
                <p className="text-5xl font-medium tracking-[-0.05em] text-[#090b0c]">Corporativo</p>
                <p className="mt-3 text-sm text-[#405654]">Para edifícios, lojas, clínicas e incorporações.</p>
                <ul className="mt-10 space-y-4 text-sm text-[#405654]">
                  <li className="flex gap-3">
                    <HomeIcon name="check-circle" size={18} className="shrink-0 text-[#06454d]" />
                    Fachadas pele de vidro e Structural Glazing
                  </li>
                  <li className="flex gap-3">
                    <HomeIcon name="check-circle" size={18} className="shrink-0 text-[#06454d]" />
                    Cronograma alinhado à liberação de vãos
                  </li>
                  <li className="flex gap-3">
                    <HomeIcon name="check-circle" size={18} className="shrink-0 text-[#06454d]" />
                    Atendimento dedicado em Divinópolis e região
                  </li>
                </ul>
                <Link
                  href="/contato/"
                  className="interactive mt-auto flex items-center justify-between rounded-full border border-[#06454d]/30 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#06454d] transition-colors hover:bg-[#06454d] hover:text-white"
                >
                  Falar com a equipe
                  <HomeIcon name="arrow-right" size={18} />
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ (AEO otimizado) */}
        <section id="faq-section" className="bg-[#e8ede7] py-28 lg:py-40">
          <div className="mx-auto grid w-[89vw] gap-16 lg:w-[91.5vw] lg:grid-cols-[0.8fr_1.2fr]">
            <div className="reveal">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16rem] text-[#06454d]">
                Perguntas frequentes
              </p>
              <h2 className="text-5xl font-medium tracking-[-0.06em] text-[#090b0c] sm:text-7xl">
                Bom saber antes de começar.
              </h2>
              <Link
                href="/perguntas-frequentes/"
                className="interactive mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#06454d] underline underline-offset-4 hover:text-[#062e34]"
              >
                Ver todas as 18 perguntas
                <HomeIcon name="arrow-right" size={16} />
              </Link>
            </div>

            <div id="faq">
              {homeFaqs.map((faq, idx) => {
                const isFirst = idx === 0;
                const isLast = idx === homeFaqs.length - 1;
                return (
                  <article
                    key={faq.id}
                    className={`faq-item ${isLast ? "border-y" : "border-t"} border-[#a4b7ac]`}
                  >
                    <button
                      type="button"
                      className="interactive flex w-full items-center justify-between gap-4 py-7 text-left"
                      aria-expanded={isFirst}
                    >
                      <span className="text-lg font-medium tracking-[-0.025em] text-[#090b0c]">{faq.question}</span>
                      <HomeIcon
                        name="add-circle"
                        size={24}
                        className={`faq-icon shrink-0 text-[#06454d] transition-transform duration-300 ${
                          isFirst ? "rotate-45" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`faq-answer overflow-hidden transition-all duration-500 ${isFirst ? "" : "max-h-0"}`}
                      style={isFirst ? { maxHeight: "16rem" } : undefined}
                    >
                      <p className="max-w-xl pb-7 text-sm leading-6 text-[#405654]">{faq.answer}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-[#e8ede7] pt-4">
          <div
            id="contact"
            className="relative mx-auto min-h-[80vh] w-[96%] overflow-hidden rounded-t-2xl bg-[#062e34] text-white lg:min-h-[95vh]"
          >
            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-[10vh] text-center">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16rem] text-[#99f5e9]">
                Seu próximo projeto começa aqui
              </p>
              <h2 className="text-5xl font-medium leading-[0.92] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
                Vamos integrar
                <br />
                <span className="font-accent font-normal italic text-[#99f5e9]">luz e precisão.</span>
              </h2>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/contato/"
                  className="interactive group flex items-center gap-3 rounded-full bg-[#99f5e9] py-2 pl-6 pr-2 text-xs font-semibold uppercase tracking-wider text-[#062e34] transition-all hover:-translate-y-1 hover:bg-white"
                >
                  Solicitar orçamento
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#062e34] text-[#99f5e9]">
                    <HomeIcon name="arrow-right-up" size={18} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </Link>
                <a
                  href={company.phoneHref}
                  className="interactive flex items-center gap-2 rounded-full border border-[#99f5e9]/45 bg-[#06454d]/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:-translate-y-1 hover:border-[#99f5e9]"
                >
                  <HomeIcon name="phone" size={17} className="text-[#99f5e9]" />
                  {company.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="absolute bottom-[-20%] left-1/2 h-[58%] w-[120%] -translate-x-1/2 overflow-hidden rounded-[50%] border border-[#437075]/60 md:w-[88%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_MEDIA.closingCta.src}
                width={HOME_MEDIA.closingCta.width}
                height={HOME_MEDIA.closingCta.height}
                loading="lazy"
                alt={HOME_MEDIA.closingCta.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[#062e34]/20" />
            </div>
            <div className="pointer-events-none absolute bottom-[-10%] left-0 h-[30%] w-full bg-[#04242a]/60 blur-3xl" />
          </div>
        </section>
      </main>

      {/* Footer com NAP verificado */}
      <footer className="overflow-hidden bg-[#04242a] px-[4.25vw] pb-8 pt-20 text-white">
        <div className="grid gap-14 border-b border-[#437075]/50 pb-16 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-2">
            <p className="max-w-md text-2xl leading-snug tracking-[-0.035em] text-[#e3fff7]">
              Esquadrias de alumínio sob medida e soluções arquitetônicas em vidro de alto padrão desde 2011.
            </p>
            <address className="mt-6 space-y-1.5 text-sm not-italic text-[#d5f3ee]/80">
              <p>Rua Rio de Janeiro, 2901 · Rancho Alegre · Divinópolis – MG · CEP 35502-456</p>
              <p>
                <a
                  href={company.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive text-[#99f5e9] underline underline-offset-4 hover:text-white"
                >
                  Ver localização e rotas no Google Maps
                </a>
              </p>
            </address>
          </div>
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.15rem] text-[#99f5e9]/70">Soluções</p>
            <div className="space-y-3 text-sm text-[#d5f3ee]">
              <Link href="/servicos/esquadrias-de-aluminio/" className="interactive block hover:text-white">
                Esquadrias de alumínio
              </Link>
              <Link href="/servicos/persianas-integradas/" className="interactive block hover:text-white">
                Persianas integradas
              </Link>
              <Link href="/servicos/pele-de-vidro/" className="interactive block hover:text-white">
                Pele de vidro e fachadas
              </Link>
              <Link href="/servicos/portas-em-acm/" className="interactive block hover:text-white">
                Portas em ACM
              </Link>
              <Link href="/servicos/guarda-corpos-de-vidro/" className="interactive block hover:text-white">
                Guarda-corpos em vidro
              </Link>
            </div>
          </div>
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.15rem] text-[#99f5e9]/70">Atendimento</p>
            <div className="space-y-3 text-sm text-[#d5f3ee]">
              <a href={company.phoneHref} className="interactive block font-medium text-[#99f5e9] hover:text-white">
                {company.phoneDisplay}
              </a>
              <Link href="/contato/" className="interactive block hover:text-white">
                Solicitar orçamento
              </Link>
              <Link href="/perguntas-frequentes/" className="interactive block hover:text-white">
                Perguntas frequentes
              </Link>
              <Link href="/sobre/" className="interactive block hover:text-white">
                Sobre a Integrar
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 text-xs uppercase tracking-wider text-[#d5f3ee]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {company.legalName} · CNPJ {company.cnpj}
          </p>
          <div className="flex gap-6">
            <Link href="/politica-de-privacidade/" className="interactive hover:text-white">
              Política de Privacidade
            </Link>
            <Link href="/servicos/" className="interactive hover:text-white">
              Todas as soluções
            </Link>
          </div>
        </div>

        <p className="wordmark-gradient select-none text-center text-[20vw] font-medium leading-[0.76] tracking-[-0.085em]">
          INTEGRAR
        </p>
      </footer>

      {/* Botão flutuante voltar ao topo */}
      <button
        id="backToTop"
        type="button"
        aria-label="Voltar ao topo"
        aria-hidden="true"
        tabIndex={-1}
        className="interactive pointer-events-none fixed bottom-6 right-6 z-40 flex h-12 w-12 translate-y-4 items-center justify-center rounded-full border border-[#99f5e9]/45 bg-[#062e34]/90 text-[#99f5e9] opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#99f5e9] hover:bg-[#06454d] hover:text-white"
      >
        <HomeIcon name="arrow-up" size={20} />
      </button>
    </>
  );
}
