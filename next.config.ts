import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      // Short links for the CV
      { source: "/brand-x", destination: "/en/case-studies/brand-x", permanent: true },
      { source: "/kahve-dunyasi", destination: "/en/case-studies/kahve-dunyasi-uk", permanent: true },
      { source: "/cv", destination: "/cv/Emir-Seyisoglu-CV.pdf", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
