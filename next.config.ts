import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Cache Components desativado: o app é 100% client-side (localStorage),
   * sem dados de servidor para armazenar em cache — a feature só gerava
   * fricção ao prerenderizar a rota dinâmica /produtos/[id]. */
  devIndicators: false,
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
