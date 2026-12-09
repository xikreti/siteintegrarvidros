export interface CompanyAddress {
  streetAddress: string;
  neighborhood: string;
  addressLocality: string;
  addressRegion: string;
  addressRegionName: string;
  postalCode: string;
  addressCountry: string;
  countryName: string;
}

export interface Company {
  name: string;
  shortName: string;
  legalName: string;
  cnpj: string;
  foundingDate: string;
  foundingYear: number;
  segment: string;
  mainActivity: string;
  positioning: string;
  address: CompanyAddress;
  phone: string;
  phoneDisplay: string;
  phoneHref: string;
  /** Pendência de configuração: informar somente dígitos com 55 + DDD quando confirmado. */
  whatsapp: string | null;
  /** Pendência de configuração: informar e-mail comercial oficial quando confirmado. */
  email: string | null;
  /** Pendência de configuração: informar horários reais de atendimento quando confirmados. */
  openingHours: readonly string[] | null;
  /** Pendência de configuração: informar URLs oficiais verificadas (Instagram, LinkedIn, Google Business Profile). */
  socialProfiles: readonly string[];
  serviceArea: string;
  primaryCity: string;
  /** Lista de expansão regional preparada para cobertura comercial efetiva (não gera doorway pages). */
  plannedRegionalCities: readonly string[];
  officialUrl: string;
  googleMapsUrl: string;
}

export const company: Company = {
  name: "Integrar Vidros e Esquadrias",
  shortName: "Integrar Vidros",
  legalName: "INTEGRAR VIDROS E ESQUADRIAS INDUSTRIA E COMERCIO LTDA.",
  cnpj: "14.543.739/0001-54",
  foundingDate: "2011-10-31",
  foundingYear: 2011,
  segment: "Indústria e comércio de vidros e esquadrias de alumínio",
  mainActivity: "Fabricação, comercialização e instalação de soluções arquitetônicas em vidro e alumínio",
  positioning: "Empresa especializada em esquadrias de alumínio sob medida e soluções arquitetônicas de alto padrão",
  address: {
    streetAddress: "Rua Rio de Janeiro, 2901",
    neighborhood: "Rancho Alegre",
    addressLocality: "Divinópolis",
    addressRegion: "MG",
    addressRegionName: "Minas Gerais",
    postalCode: "35502-456",
    addressCountry: "BR",
    countryName: "Brasil",
  },
  phone: "+55 37 3214-3574",
  phoneDisplay: "(37) 3214-3574",
  phoneHref: "tel:+553732143574",
  whatsapp: "553732143574",
  email: null,
  openingHours: null,
  socialProfiles: [],
  serviceArea: "Divinópolis e região (Minas Gerais)",
  primaryCity: "Divinópolis/MG",
  plannedRegionalCities: [
    "Divinópolis",
    "Itaúna",
    "Nova Serrana",
    "Carmo do Cajuru",
    "Cláudio",
    "Pará de Minas",
    "São Gonçalo do Pará",
    "Formiga",
    "Oliveira",
    "Bom Despacho",
    "Lagoa da Prata",
    "Arcos",
    "Betim",
    "Contagem",
    "Belo Horizonte",
    "Nova Lima",
  ],
  officialUrl: "https://integrarvidros.com.br",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Rua Rio de Janeiro, 2901, Rancho Alegre, Divinópolis, MG, 35502-456, Brasil"),
};

export function formattedAddress(addr: CompanyAddress = company.address): string {
  return `${addr.streetAddress}, ${addr.neighborhood}, ${addr.addressLocality} – ${addr.addressRegion}, CEP ${addr.postalCode}`;
}

export const defaultWhatsappMessage =
  "Olá! Gostaria de solicitar um orçamento de esquadrias de alumínio sob medida. Conheci a Integrar Vidros através do site.";

export function whatsappLink(number: string | null, customMessage?: string): string | null {
  if (!number || !/^[1-9]\d{7,14}$/.test(number)) return null;
  const text = customMessage?.trim() || defaultWhatsappMessage;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
