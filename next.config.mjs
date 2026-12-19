/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR || ".next", // lets dev use a fresh folder if .next is locked by another tool
};

export default nextConfig;
