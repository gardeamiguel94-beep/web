import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "servicios/", "condominios/", "como-trabajamos/", "tecnologia/", "nosotros/", "contacto/", "unete-a-bid/", "garantia/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}/${p}`, lastModified: now })),
    ...services.map((s) => ({ url: `${site.url}/servicios/${s.slug}/`, lastModified: now })),
  ];
}
