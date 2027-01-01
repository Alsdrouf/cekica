import { networkInterfaces } from "node:os";

import type { NextConfig } from "next";

const isDev: boolean = process.env.NODE_ENV === "development";

/**
 * Lue pendant « next build ». Le téléphone ne parle ainsi qu'au site : un seul port à
 * ouvrir, pour les pages comme pour le temps réel.
 */
const apiUrl = process.env.API_URL ?? "http://127.0.0.1:4000";

/** `wiki` : la page « Créer un mod » cherche ses photos sans passer par le serveur. */
const policy = (wiki: boolean): string =>
  [
    "default-src 'self'",
    // Les pages sont prérendues, leurs scripts ne peuvent pas porter de nonce.
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' blob: data:${wiki ? " https://*.wikimedia.org" : ""}`,
    // L'extrait qu'on vient de couper, avant de l'envoyer.
    `media-src 'self' blob:${wiki ? " https://video-ssl.itunes.apple.com https://video.akamai.steamstatic.com" : ""}`,
    "font-src 'self'",
    `connect-src 'self' ws: wss:${wiki ? " https://fr.wikipedia.org https://commons.wikimedia.org" : ""}`,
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
    // L'admin installe des mods jusqu'à 150 Mo, et Next coupe à 10 sans ça.
    proxyClientMaxBodySize: "155mb",
  },
  rewrites: () => [
    { source: "/api/:path*", destination: `${apiUrl}/api/:path*` },
  ],
  headers: () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: policy(false) },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "no-referrer" },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=()",
        },
      ],
    },
    // Après l'autre : à clé égale, Next garde la dernière.
    {
      source: "/create",
      headers: [{ key: "Content-Security-Policy", value: policy(true) }],
    },
  ],
};

export default nextConfig;
