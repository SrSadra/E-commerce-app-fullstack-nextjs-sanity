import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { // in this way we can accept images from sanity for Image tag
    remotePatterns: [{
      protocol: "https",
      hostname: "cdn.sanity.io"
    }]
  }
};

export default nextConfig;
