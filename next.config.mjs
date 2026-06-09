/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    serverComponentsExternalPackages: ['pg'],
  },
  // Turbopack configuration (empty to silence webpack config warning)
  turbopack: {},
  webpack: (config) => {
    config.externals = [...(config.externals || []), {
      'pg-native': 'pg-native',
    }];
    return config;
  },
}

export default nextConfig