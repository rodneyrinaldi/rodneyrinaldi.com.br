import type { MetadataRoute } from "next";
import { landings } from "@/lib/landings";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/privacidade`, changeFrequency: "yearly", priority: 0.2 },
    // Published landing pages only: drafts stay out of search.
    ...landings
      .filter((l) => l.published)
      .map((l) => ({ url: `${SITE_URL}/${l.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
