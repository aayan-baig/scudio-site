import type { MetadataRoute } from "next";

import { SITE_URL } from "@/app/lib/site";
import legalContent from "./lib/legal-content.json";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/support`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: legalContent.urls.privacy,
      lastModified: legalContent.privacy.effectiveDate,
      changeFrequency: "yearly",
    },
    {
      url: legalContent.urls.terms,
      lastModified: legalContent.terms.effectiveDate,
      changeFrequency: "yearly",
    },
  ];
}

