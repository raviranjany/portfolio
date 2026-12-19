import type { MetadataRoute } from "next";
import { site } from "@/lib/metadata";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/projects", "/experience", "/skills", "/contact", ...projects.map(p => "/projects/" + p.slug)]
    .map(path => ({ url: new URL(path, site).href }));
}
