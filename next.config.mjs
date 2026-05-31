/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  eslint: {
    // Ignore during builds to ensure clean migration first
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Ignore during builds to ensure clean migration first
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
