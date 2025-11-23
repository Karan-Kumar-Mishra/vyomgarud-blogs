/** @type {import('next').NextConfig} */
const hostEnv = process.env.NEXT_PUBLIC_STRAPI_HOSTNAME;

const nextConfig = {
  images: {
    unoptimized: true,
    // Remove the deprecated 'domains' and use only 'remotePatterns'
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '1337',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http', 
        hostname: 'localhost',
        port: '1337',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: '10.25.102.216',
        port: '1337',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'your-strapi-domain.com',
        pathname: '/uploads/**',
      },
      // Add dynamic hostEnv if available
      ...(hostEnv ? [{
        protocol: 'http',
        hostname: hostEnv,
        port: '1337',
        pathname: '/uploads/**',
      }] : []),
    ],
  },
  // Add this to handle longer build times
  staticPageGenerationTimeout: 1000,
}

module.exports = nextConfig