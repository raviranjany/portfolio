import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,

  async rewrites() {
    return [{ source: "/resume.pdf", destination: "/Raviranjan_kumar_2,6.pdf" }];
  },
};

export default nextConfig;
