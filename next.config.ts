import { networkInterfaces } from "node:os";

import type { NextConfig } from "next";

const isDev: boolean = process.env.NODE_ENV === "development";

/**
 * Lue pendant « next build ». Le téléphone ne parle ainsi qu'au site : un seul port à
 * ouvrir, pour les pages comme pour le temps réel.
 */
const apiUrl = process.env.API_URL ?? "http://127.0.0.1:4000";

const contentSecurityPolicy = [
  "default-src 'self'",
  // Les pages sont prérendues, leurs scripts ne peuvent pas porter de nonce.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  // L'extrait qu'on vient de couper, avant de l'envoyer.
  "media-src 'self' blob:",
  "font-src 'self'",
  "connect-src 'self' ws: wss:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  output: process.env.STANDALONE ? "standalone" : undefined,
  poweredByHeader: false,
  cacheComponents: true,
  // Les téléphones ouvrent la version de développement avec l'adresse du Wi-Fi.
  allowedDevOrigins: Object.values(networkInterfaces()).flatMap((addresses) =>
    (addresses ?? []).map(({ address }) => address),
  ),
  experimental: {
    optimizePackageImports: ["@mantine/core", "@mantine/hooks"],
    // L'admin envoie des vidéos jusqu'à 60 Mo, et Next coupe à 10 sans ça.
    proxyClientMaxBodySize: "64mb",
  },
  rewrites: () => [
    { source: "/api/:path*", destination: `${apiUrl}/api/:path*` },
  ],
  headers: () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "no-referrer" },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=()",
        },
      ],
    },
  ],
};

export default nextConfig;
