import type { NextConfig } from "next";

// The site is one hand-built page (public/home.html) plus its assets in public/prei/.
const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/home.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
