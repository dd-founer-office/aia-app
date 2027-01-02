import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/aram/karthikeyan-preethi-t5k8z3",
        destination: "/ninaivin-anjali/karthikeyan-preethi-t5k8z3",
        permanent: true,
      },
    ];
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
  },
};

export default nextConfig;
