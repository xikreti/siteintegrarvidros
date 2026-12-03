import { company } from "@/content/company";
import type { FaqItem } from "@/content/faq";
import { services, type Service } from "@/content/services";
import { absoluteUrl } from "@/lib/site";

export const ORGANIZATION_ID = `${company.officialUrl}/#organization`;
export const WEBSITE_ID = `${company.officialUrl}/#website`;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    "@type": ["HomeAndConstructionBusiness", "Organization"],
    "@id": ORGANIZATION_ID,
    name: company.name,
    legalName: company.legalName,
    description: `${company.positioning}. ${company.mainActivity}, localizada em ${company.address.addressLocality}, ${company.address.addressRegionName}, atuando desde ${company.foundingYear}.`,
    url: `${company.officialUrl}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${company.officialUrl}/#logo`,
      url: absoluteUrl("/marca.png"),
      width: 260,
      height: 187,
      caption: company.name,
    },
    image: {
      "@type": "ImageObject",
      url: absoluteUrl("/compartilhamento.png"),
      width: 1200,
      height: 630,
    },
    telephone: company.phone,
    ...(company.email ? { email: company.email } : {}),
    foundingDate: company.foundingDate,
    taxID: company.cnpj,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.streetAddress}, ${company.address.neighborhood}`,
      addressLocality: company.address.addressLocality,
      addressRegion: company.address.addressRegion,
      postalCode: company.address.postalCode,
      addressCountry: company.address.addressCountry,
    },
    hasMap: company.googleMapsUrl,
    areaServed: [
      {
        "@type": "City",
        name: company.address.addressLocality,
        containedInPlace: {
          "@type": "State",
          name: company.address.addressRegionName,
        },
      },
      {
        "@type": "State",
        name: company.address.addressRegionName,
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: company.phone,
        contactType: "sales",
        areaServed: company.address.addressCountry,
        availableLanguage: ["Portuguese"],
      },
    ],
    ...(company.socialProfiles.length > 0 ? { sameAs: [...company.socialProfiles] } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Soluções em Vidros e Esquadrias de Alumínio",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: absoluteUrl(`/servicos/${service.slug}/`),
        },
      })),
    },
  };
}

export function buildWebsiteSchema(): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${company.officialUrl}/`,
    name: company.name,
    description: `${company.positioning} em ${company.primaryCity}.`,
    inLanguage: "pt-BR",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function buildGlobalGraph(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [buildOrganizationSchema(), buildWebsiteSchema()],
  };
}

export function buildBreadcrumbSchema(items: readonly BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildWebPageSchema(params: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}): Record<string, unknown> {
  const url = absoluteUrl(params.path);
  return {
    "@type": params.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: params.name,
    description: params.description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };
}

export function buildServiceSchema(service: Service): Record<string, unknown> {
  const url = absoluteUrl(`/servicos/${service.slug}/`);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.description,
    url,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: {
      "@type": "State",
      name: company.address.addressRegionName,
    },
    image: absoluteUrl("/compartilhamento.png"),
  };
}

export function buildFaqSchema(items: readonly Pick<FaqItem, "question" | "answer">[]): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildGraph(nodes: readonly Record<string, unknown>[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
