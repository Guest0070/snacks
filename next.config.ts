import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // If hosting on a subpath like https://username.github.io/repo-name/
  // uncomment and set basePath:
  // basePath: '/repo-name',
};

export default nextConfig;
