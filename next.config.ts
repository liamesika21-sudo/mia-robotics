import type { NextConfig } from "next";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.youtube-nocookie.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      // Hebrew was removed (30 Nov 2026): every /he address goes to its /en twin.
      { source: "/he", destination: "/en", permanent: true },
      { source: "/he/:path*", destination: "/en/:path*", permanent: true },
      // The old Vercel address goes to the real domain. Switched on by REDIRECT_VERCEL_HOST=1, so it can be
      // turned on only once mia-robotics.com is attached to the project and serving the site.
      ...(process.env.REDIRECT_VERCEL_HOST === "1"
        ? [
            {
              source: "/:path*",
              has: [{ type: "host" as const, value: "mia-robotics.vercel.app" }],
              destination: "https://mia-robotics.com/:path*",
              permanent: true,
            },
          ]
        : []),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/video/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
