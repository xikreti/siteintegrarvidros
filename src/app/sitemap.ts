import type { MetadataRoute } from "next";
import { company } from "@/content/company";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { absoluteUrl, isPublic } from "@/lib/site";

export const dynamic = "force-static";

const STATIC_LAST_MODIFIED = "2026-12-02";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublic || !company.officialUrl) return [];

  const corePages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/servicos/"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/sobre/"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/perguntas-frequentes/"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/contato/"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/politica-de-privacidade/"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: absoluteUrl(`/servicos/${service.slug}/`),
    lastModified: service.lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectPages: MetadataRoute.Sitemap = projects.length
    ? [
        {
          url: absoluteUrl("/projetos/"),
          lastModified: STATIC_LAST_MODIFIED,
          changeFrequency: "monthly",
          priority: 0.75,
        },
      ]
    : [];

  return [...corePages, ...servicePages, ...projectPages];
}
