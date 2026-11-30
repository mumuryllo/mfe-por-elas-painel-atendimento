/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['shared-ui'],
  compiler: {
    styledComponents: true,
  },
  async rewrites() {
    return [
      {
        source: '/api-proxy/:path*',
        destination: `${process.env.NEXT_PUBLIC_GATEWAY_TARGET}/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;