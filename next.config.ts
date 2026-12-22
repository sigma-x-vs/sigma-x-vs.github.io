import type { NextConfig } from "next";

// Builds plain files into out/, so any static host can serve the site, including GitHub Pages.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default config;
