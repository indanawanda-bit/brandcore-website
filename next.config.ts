import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/services/press-release-distribution",
        destination: "/press-release",
        permanent: true
      }
    ];
  }
};
export default nextConfig;
