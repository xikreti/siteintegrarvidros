import type { MetadataRoute } from "next";
import { company } from "@/content/company";
import { isPublic } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!isPublic || !company.officialUrl) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", company.officialUrl).href,
  };
}
