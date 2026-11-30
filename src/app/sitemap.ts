import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/privacidad`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/terminos`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/eliminar-cuenta`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/libro-de-reclamaciones`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
