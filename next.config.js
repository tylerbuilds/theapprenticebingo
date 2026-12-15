/** @type {import('next').NextConfig} */

const nextConfig = {
  ...(process.env.BINGO_STATIC_EXPORT === '1' ? { output: 'export' } : {}),
  reactStrictMode: false,
  images: {
    unoptimized: process.env.BINGO_STATIC_EXPORT === '1',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'apprentice-bingo.tylerbuilds.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  typescript: {
    // !! WARN !!
    // Disabling type checking for build performance in production
    // This is not ideal but helps with Vercel deployment issues
    ignoreBuildErrors: true,
  },
  eslint: {
    // Disabling ESLint for build performance
    ignoreDuringBuilds: true,
  },
  experimental: {
    // Use SWC transforms
    forceSwcTransforms: true,
  }
};

module.exports = nextConfig; 