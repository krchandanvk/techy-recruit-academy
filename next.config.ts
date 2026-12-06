import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: { ignoreDuringBuilds: true },
  // Course lesson drafts (content/courses) are read at runtime by the admin import.
  // "Career Paths" were renamed to "Career Courses" (Dec 2026); keep old links working.
  async redirects() {
    return [{ source: "/career-paths", destination: "/career-courses", permanent: true }];
  },
  outputFileTracingIncludes: {
    "/admin/courses/[num]": ["./content/courses/**/*"],
    "/dashboard/career": ["./content/career/**/*"],
    "/dashboard/career/[slug]": ["./content/career/**/*"],
    "/certificate/[id]/pdf": ["./assets/fonts/**/*", "./assets/signature-director.png"],
  },
};

export default nextConfig;
