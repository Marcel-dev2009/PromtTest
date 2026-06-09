/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['@radix-ui/react-icons', 'lucide-react']
  },
  // Turbopack configuration (empty to silence webpack config warning)
  turbopack: {},
  // Disable webpack cache to prevent ENOENT errors
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      config.cache = false
    }
    // Add resolve aliases for the problematic packages
    config.resolve.alias = {
      ...config.resolve.alias,
      'next/dist/compiled/node-fetch': 'node-fetch',
      'next/dist/compiled/ws': 'ws',
      'next/dist/compiled/edge-runtime': '@edge-runtime/primitives'
    }
    return config
  }
}

module.exports = nextConfig