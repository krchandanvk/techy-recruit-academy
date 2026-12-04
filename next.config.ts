import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: { ignoreDuringBuilds: true },
  // Course lesson drafts (content/courses) are read at runtime by the admin import.
  outputFileTracingIncludes: {
    "/admin/courses/[num]": ["./content/courses/**/*"],
  },
};

export default nextConfig;
