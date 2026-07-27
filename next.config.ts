import type { NextConfig } from "next";

// GitHub Pages serves this site from https://<user>.github.io/Modern-Commerce-GIFT-Website-/
// so every internal path needs the repo name prefixed. Only apply the prefix
// for the static GitHub Pages export — local dev and a "real" custom-domain
// deployment should keep serving from the root.
const isGithubPagesExport = process.env.DEPLOY_TARGET === "github-pages";
const repoBasePath = "/Modern-Commerce-GIFT-Website-";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(isGithubPagesExport && {
    output: "export",
    basePath: repoBasePath,
    assetPrefix: repoBasePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
