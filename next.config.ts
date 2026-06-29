import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project. A stray lockfile in a parent
  // directory was otherwise being inferred as the root by Turbopack.
  // process.cwd() (the project dir when npm runs scripts) resolves correctly
  // under Next's config loader, where __dirname pointed at the wrong place.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
