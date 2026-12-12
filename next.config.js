/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_PORTFOLIO_VERSION: process.env.GITHUB_SHA?.slice(0, 12) || 'mobile-trail',
  },
  turbopack: {
    root: __dirname,
  },
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
