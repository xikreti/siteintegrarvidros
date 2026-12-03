import type { MetadataRoute } from "next";
import { company } from "@/content/company";
import { isPublic } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!isPublic || !company.officialUrl) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      {
        userAgent: ["Googlebot", "Bingbot", "Applebot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot"],
        allow: "/",
      },
      {
        // Bloqueia crawlers de treinamento de modelos por padrão até decisão explícita da empresa
        userAgent: ["GPTBot", "Google-Extended", "CCBot", "anthropic-ai", "ClaudeBot", "Bytespider"],
        disallow: "/",
      },
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: new URL("/sitemap.xml", company.officialUrl).href,
    host: company.officialUrl,
  };
}
