import type { MetadataRoute } from "next";
import { site } from "@/content";

// Update when the content changes (a fixed date keeps the sitemap static).
const updated = "2026-12-13";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: updated, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/cv/Muhammad_Akif_Naveed_CV.pdf`, lastModified: updated, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/llms.txt`, lastModified: updated, changeFrequency: "monthly", priority: 0.3 },
  ];
}
