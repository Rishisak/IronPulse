import type { NextConfig } from "next";

const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
});

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // @ts-expect-error - turbopack option is valid in Next 16 but missing from types
    turbopack: false,
  }
};

export default withPWA(nextConfig);
