import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    // Halaman berpassword untuk tim: jangan pernah masuk mesin pencari. Sengaja tidak disebut di robots.txt atau sitemap.
    return [{ source: "/materi-sales/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] }];
  },
  async redirects() {
    return [
      // Halaman press release dobel digabung jadi satu halaman.
      { source: "/press-release", destination: "/jasa-press-release", permanent: true },
      { source: "/services/press-release-distribution", destination: "/jasa-press-release", permanent: true },
      // Halaman tipis / duplikat diarahkan ke halaman yang lebih lengkap.
      { source: "/products", destination: "/products/corepr", permanent: true },
      { source: "/industries", destination: "/services", permanent: true },
      { source: "/team", destination: "/about", permanent: true },
      { source: "/careers", destination: "/contact", permanent: true }
    ];
  }
};
export default nextConfig;
