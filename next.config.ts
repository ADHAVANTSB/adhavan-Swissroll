import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";
const repoPath = "/Adhavan-Portfolio-GitHubTemplate";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  ...(githubPages
    ? {
        output: "export" as const,
        basePath: repoPath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
