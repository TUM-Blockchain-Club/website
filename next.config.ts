import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    qualities: [75, 90, 95],
  },
  async redirects() {
    return [
      {
        source: "/conference",
        destination: "https://conference.tum-blockchain.com",
        permanent: true,
      },
      {
        source: "/info-event",
        destination: "/membership",
        permanent: false,
      },
    ];
  },
  // Brand images moved to public/images in December 2026. Keep the old public URL
  // working for links outside this repository (emails, other sites, bookmarks).
  async rewrites() {
    return [{ source: "/tbc-wordmark.png", destination: "/images/brand/tbc-wordmark.png" }];
  },
};

export default nextConfig;
