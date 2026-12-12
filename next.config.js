/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.imgur.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "stable2.justinkim.win",
      },
    ],
  },
};

module.exports = nextConfig;
