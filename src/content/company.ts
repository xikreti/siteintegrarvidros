export interface Company {
  name: string;
  whatsapp: string | null;
  serviceArea: string | null;
  email: string | null;
  officialUrl: string | null;
}

export const company: Company = {
  name: "Integrar Vidros e Esquadrias",
  whatsapp: null,
  serviceArea: null,
  email: null,
  officialUrl: null,
};

export const whatsappMessage = "Olá! Gostaria de solicitar um orçamento com a Integrar Vidros e Esquadrias.";

export function whatsappLink(number: string | null) {
  if (!number || !/^[1-9]\d{7,14}$/.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage)}`;
}
