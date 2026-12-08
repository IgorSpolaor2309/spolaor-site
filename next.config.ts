import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  experimental: { optimizePackageImports: ["motion"] },
  // Área privada (/leads): nunca indexada nem guardada em cache compartilhado.
  // Página de materiais do Instagram (link fixo das respostas do direct). O arquivo é trocado toda semana.
  async rewrites() {
    return [
      { source: "/materiais", destination: "/materiais/index.html" },
      // Oferta de fim de ano (funil com vídeo): /vsl = landing page, /vsl/vendas e /vsl/site.
      { source: "/vsl", destination: "/vsl/landing/index.html" },
      { source: "/vsl/vendas", destination: "/vsl/vendas/index.html" },
      { source: "/vsl/site", destination: "/vsl/site/index.html" },
    ];
  },
  async headers() {
    return [
      {
        source: "/leads/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
