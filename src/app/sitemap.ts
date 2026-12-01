import type { MetadataRoute } from "next";
import { company } from "@/content/company";
import { isPublic, navigation } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublic || !company.officialUrl) return [];
  const origin = company.officialUrl;
  return navigation.map(({ href }) => ({ url: new URL(href, origin).href }));
}
