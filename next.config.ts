import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
  },
  async redirects() {
    return [
      {
        source: "/streamer-cabins",
        destination: "/streamer-district",
        permanent: true,
      },
      {
        source: "/gaming-experience",
        destination: "/experiences",
        permanent: true,
      },
      {
        source: "/sim-racing",
        destination: "/racing-simulators",
        permanent: true,
      },
      {
        source: "/ps5",
        destination: "/ps5-gaming",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/story",
        permanent: true,
      },
      {
        source: "/early-access",
        destination: "/access",
        permanent: true,
      },
      {
        source: "/register",
        destination: "/access",
        permanent: true,
      },
      {
        source: "/location",
        destination: "/gaming-cafe-somajiguda",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
