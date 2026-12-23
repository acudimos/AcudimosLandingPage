import { blogPosts } from "@/data/blog";
import { allServices, serviceCategories } from "@/data/services/services";
import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...serviceCategories.map((category) => ({
      url: `${SITE_URL}/servicios/${category.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...allServices.map((service) => ({
      url: `${SITE_URL}${service.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/preguntas-frecuentes`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/pqrs`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacidad`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terminos`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
