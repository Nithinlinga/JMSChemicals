import type { MetadataRoute } from "next";
import { site } from "@/config/site";

const paths = [
  "/",
  "/manpower",
  "/housekeeping",
  "/security",
  "/chemicals",
  "/medical-uniforms",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: new URL(path, site.domain).toString(),
  }));
}
