/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["framer-motion", "@heroicons/react", "clsx"],
  },
};

export default nextConfig;
