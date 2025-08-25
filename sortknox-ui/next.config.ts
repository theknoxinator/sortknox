import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    console.log(`DJANGO_ENDPOINT: ${process.env.DJANGO_ENDPOINT}`);
    return [
      {
        source: '/api/:path*/',
        destination: process.env.DJANGO_ENDPOINT
          ? `http://${process.env.DJANGO_ENDPOINT}:8000/api/:path*/`
          : 'http://localhost:8000/api/:path*/',
      }
    ]
  },
  trailingSlash: true,
};

export default nextConfig;
