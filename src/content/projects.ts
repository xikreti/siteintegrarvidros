export interface Project {
  slug: string;
  name: string;
  city: string;
  category: "Residencial" | "Comercial" | "Corporativo";
  description: string;
  solutions: readonly string[];
  relatedServiceSlugs: readonly string[];
  image: `/${string}`;
  alt: string;
  width: number;
  height: number;
}

/**
 * Adicione somente obras reais com fotografias autorizadas e nunca divulgue endereços privados de clientes.
 * Enquanto estiver vazia, /projetos/ permanece fora do menu principal e do sitemap de produção.
 */
export const projects: readonly Project[] = [];
