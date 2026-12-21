import type { MetadataRoute } from "next";
import { site, routes } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...routes].map((path) => ({
    url: new URL("/" + path, site).href,
  }));
}
