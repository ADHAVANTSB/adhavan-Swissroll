import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";
const repoName =
  process.env.GITHUB_REPOSITORY?.split("/")[1] ??
  "Adhavan-Portfolio-GitHubTemplate";
const repoPath = `/${repoName}`;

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
