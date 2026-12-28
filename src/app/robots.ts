import type { MetadataRoute } from "next";
import { site, indexable } from "@/lib/site";

export const dynamic = "force-static";

// Permite buscadores y rastreadores de IA (GEO). La app de clientes vive en otro host.
export default function robots(): MetadataRoute.Robots {
  // Versión de revisión: bloquea todo hasta que BID confirme datos y permisos
  if (!indexable) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended"], allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
