import type { NextConfig } from "next";

// GitHub Pages serves this site from https://<user>.github.io/<repo>/, so every
// internal path needs the repo name prefixed. GITHUB_ACTIONS/GITHUB_REPOSITORY
// are set automatically by every Actions run — this is the standard pattern
// Next.js recommends for GitHub Pages deploys, so it works with the stock
// "Deploy Next.js site to Pages" workflow with no extra env config. Local dev
// and non-Pages deployments (e.g. a future custom domain) keep serving from root.
const isGithubActionsRun = process.env.GITHUB_ACTIONS === "true";
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const repoBasePath = repoName ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(isGithubActionsRun && {
    output: "export",
    basePath: repoBasePath,
    assetPrefix: repoBasePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
