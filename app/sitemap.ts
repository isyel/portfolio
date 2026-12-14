import type { MetadataRoute } from "next";
import { getAll } from "@/lib/content";
import { site } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/case-studies", "/writing", "/how-i-lead", "/now", "/about", "/hire-me"].map((p) => ({ url: `${site.url}${p}` }));
  const essays = getAll("writing").filter((e) => !e.draft).map((e) => ({ url: `${site.url}/writing/${e.slug}`, lastModified: e.date }));
  const work = getAll("case-studies").filter((c) => !c.draft).map((c) => ({ url: `${site.url}/case-studies/${c.slug}` }));
  return [...pages, ...essays, ...work];
}
