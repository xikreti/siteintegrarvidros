export interface Service {
  id: string;
  title: string;
  description: string;
}

export const serviceCategories = [
  {
    id: "vidros",
    title: "Vidros",
    description: "Luz natural, transparência e integração entre ambientes.",
    detail: "O vidro pode criar continuidade visual entre espaços, valorizar a entrada de luz e dar leveza à arquitetura. O uso, as dimensões e a privacidade ajudam a orientar a escolha.",
  },
  {
    id: "esquadrias",
    title: "Esquadrias",
    description: "Aberturas que ajudam a conectar os espaços e definem a linguagem da fachada.",
    detail: "As esquadrias compõem as aberturas do projeto. A posição, as medidas e o modo de abertura influenciam a circulação, a ventilação e o aproveitamento do espaço.",
  },
] as const;

export const services: readonly Service[] = [];
