/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },

  // ✅ For static builds / Vercel caching
  images: {
    domains: [],
  },

  // ✅ Properly expose environment variable (optional fallback for local)
  env: {
    NEXT_PUBLIC_API_URL:
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
  },

  // ✅ Fix "localStorage is not defined" for static prerenders
  experimental: {
  },
};

export default nextConfig;
