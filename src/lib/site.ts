import type { Metadata } from "next";
import { company, whatsappLink } from "@/content/company";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export const isPublic = process.env.SITE_PUBLIC === "true";

if (isPublic) {
  let origin: URL | undefined;
  try {
    if (company.officialUrl) origin = new URL(company.officialUrl);
  } catch {
    // The same validation message covers missing and malformed addresses.
  }

  if (!origin || origin.protocol !== "https:" || company.officialUrl !== origin.origin ||
      !origin.hostname.includes(".") || origin.username || origin.password ||
      !whatsappLink(company.whatsapp) || !company.serviceArea?.trim() || !services.length) {
    throw new Error("Preencha o domínio HTTPS oficial, o WhatsApp, a região atendida e a lista de serviços antes do build público.");
  }
}

export const navigation = [
  { label: "Início", href: "/" },
  { label: "Serviços", href: "/servicos/" },
  { label: "Sobre", href: "/sobre/" },
  ...(projects.length ? [{ label: "Projetos", href: "/projetos/" }] : []),
  { label: "Contato", href: "/contato/" },
];

export function pageMetadata(title: string, description: string, path: string, hidden = false): Metadata {
  const index = isPublic && !hidden;
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    robots: { index, follow: index },
    ...(index && company.officialUrl ? {
      alternates: { canonical: new URL(path, company.officialUrl) },
    } : {}),
    openGraph: {
      title,
      description,
      locale: "pt_BR",
      type: "website",
      siteName: company.name,
      images: [{ url: "/compartilhamento.png", width: 1200, height: 630, alt: company.name }],
      ...(index && company.officialUrl ? { url: new URL(path, company.officialUrl) } : {}),
    },
  };
}
