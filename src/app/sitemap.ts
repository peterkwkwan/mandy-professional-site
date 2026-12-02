import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: "2026-12-02",
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITE_URL}/images/mandy-standing.png`,
        `${SITE_URL}/images/mandy-headshot.png`,
      ],
    },
  ];
}
