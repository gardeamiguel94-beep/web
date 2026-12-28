import type { NextConfig } from "next";

// EXPORT=1 genera una versión estática (carpeta out/) para vistas previas.
// En producción (Vercel) se usa el build normal, con optimización de imágenes.
const isExport = process.env.EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isExport
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : { trailingSlash: true }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
