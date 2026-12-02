import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { href, type Locale, type PageKey } from "@/lib/i18n";

const pages: PageKey[] = ["home", ...(site.platformPublic ? (["platform"] as PageKey[]) : []), "company", "contact", ...(site.privacyApproved ? (["privacy"] as PageKey[]) : [])];

export default function sitemap(): MetadataRoute.Sitemap {
  const langs: Locale[] = ["en"];
  return pages.flatMap((p) =>
    langs.map((l) => ({
      url: `${site.url}${href(l, p)}`,
      changeFrequency: "monthly" as const,
      priority: p === "home" ? 1 : 0.7,
    }))
  );
}
