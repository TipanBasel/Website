import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { designs } from "@/lib/designs";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...designs.map((d) => ({ url: `${site.url}/designs/${d.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
