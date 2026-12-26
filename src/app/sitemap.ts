import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { site } from "@/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/journals",
    ...getPosts("en").map((p) => `/journals/${p.slug}`),
  ].map((path) => ({ url: `${site.url}${path}` }));
}
