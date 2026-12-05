import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [100, 75],
  },
  // Keep the resume PDF out of search results. PDFs can't carry a
  // <meta name="robots"> tag, so the noindex has to go in a response header.
  async headers() {
    return [
      {
        source: "/:path(resume|Resume).pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/Resume.pdf",
        destination: "/resume.pdf",
      },
    ];
  },
};

export default nextConfig;
