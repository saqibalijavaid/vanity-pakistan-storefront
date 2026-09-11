import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/**",
      },
    ],
    // Product photography is portrait 4:5; these are the widths the grid and
    // the PDP gallery actually request.
    imageSizes: [96, 128, 200, 256, 384],
    deviceSizes: [420, 640, 828, 1080, 1200, 1600],
  },
};

export default nextConfig;
