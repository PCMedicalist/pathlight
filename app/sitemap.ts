import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

type SitemapEntry = NonNullable<MetadataRoute.Sitemap[number]>;

const ROUTES: Array<{
  path: string;
  priority: string;
  changeFrequency: NonNullable<SitemapEntry["changeFrequency"]>;
}> = [
  { path: "/", priority: "1.0", changeFrequency: "weekly" },
  { path: "/content", priority: "0.4", changeFrequency: "weekly" },
  { path: "/coping", priority: "0.8", changeFrequency: "weekly" },
  { path: "/coping/es", priority: "0.6", changeFrequency: "weekly" },
  { path: "/offline", priority: "0.3", changeFrequency: "yearly" },
  { path: "/offline/es", priority: "0.3", changeFrequency: "yearly" },
  { path: "/privacy", priority: "0.5", changeFrequency: "yearly" },
  { path: "/privacy/es", priority: "0.4", changeFrequency: "yearly" },
  { path: "/resources", priority: "0.9", changeFrequency: "weekly" },
  { path: "/resources/es", priority: "0.7", changeFrequency: "weekly" },
  { path: "/resources/municipalities", priority: "0.7", changeFrequency: "weekly" },
  { path: "/resources/municipalities/es", priority: "0.6", changeFrequency: "weekly" },
  { path: "/safety-plan", priority: "0.8", changeFrequency: "monthly" },
  { path: "/safety-plan/es", priority: "0.7", changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: Number(route.priority),
  }));
}