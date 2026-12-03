import type { Metadata } from "next";
import { company, whatsappLink } from "@/content/company";
import { BRAND_MEDIA } from "@/content/media";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export const isPublic = process.env.SITE_PUBLIC === "true";

if (isPublic) {
  let origin: URL | undefined;
  try {
    if (company.officialUrl) origin = new URL(company.officialUrl);
  } catch {
    // Same validation message covers missing and malformed origins.
  }

  const hasContactChannel = Boolean(company.phone?.trim() || whatsappLink(company.whatsapp));

  if (
    !origin ||
    origin.protocol !== "https:" ||
    company.officialUrl !== origin.origin ||
    !origin.hostname.includes(".") ||
    origin.username ||
    origin.password ||
    !hasContactChannel ||
    !company.serviceArea?.trim() ||
    !services.length
  ) {
    throw new Error(
      "Preencha o domínio HTTPS oficial, um canal comercial (telefone ou WhatsApp), a região atendida e a lista de serviços antes do build público."
    );
  }
}

export const navigation = [
  { label: "Início", href: "/" },
  { label: "Serviços", href: "/servicos/" },
  { label: "Sobre", href: "/sobre/" },
  ...(projects.length ? [{ label: "Projetos", href: "/projetos/" }] : []),
  { label: "Perguntas frequentes", href: "/perguntas-frequentes/" },
  { label: "Contato", href: "/contato/" },
];

export const footerNavigation = [
  ...navigation,
  { label: "Política de privacidade", href: "/politica-de-privacidade/" },
];

export function absoluteUrl(path: string): string {
  return new URL(path, company.officialUrl).href;
}

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  options?: {
    hidden?: boolean;
    absoluteTitle?: boolean;
    ogImage?: string;
    ogImageWidth?: number;
    ogImageHeight?: number;
    ogImageAlt?: string;
  }
): Metadata {
  const hidden = options?.hidden ?? false;
  const index = isPublic && !hidden;
  const canonicalUrl = absoluteUrl(path);
  const ogImagePath = options?.ogImage ?? BRAND_MEDIA.ogDefault.src;
  const ogImageWidth = options?.ogImageWidth ?? BRAND_MEDIA.ogDefault.width;
  const ogImageHeight = options?.ogImageHeight ?? BRAND_MEDIA.ogDefault.height;
  const ogImageAlt = options?.ogImageAlt ?? BRAND_MEDIA.ogDefault.alt;
  const resolvedTitle = path === "/" || options?.absoluteTitle ? { absolute: title } : title;

  return {
    title: resolvedTitle,
    description,
    robots: {
      index,
      follow: index,
      googleBot: {
        index,
        follow: index,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "pt-BR": canonicalUrl,
      },
    },
    openGraph: {
      title,
      description,
      locale: "pt_BR",
      type: "website",
      siteName: company.name,
      url: canonicalUrl,
      images: [
        {
          url: ogImagePath,
          width: ogImageWidth,
          height: ogImageHeight,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImagePath],
    },
  };
}
