import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const site = new URL(process.env.SITE_URL || profile.site);

export function pageMeta(path: string, title: string, description: string): Metadata {
  const fullTitle = title + " | " + profile.name;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: profile.name, type: "website", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/opengraph-image"] },
  };
}
