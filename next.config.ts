import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the floating "N" dev badge in the corner (errors still show when needed)
  devIndicators: false,
};

export default nextConfig;
