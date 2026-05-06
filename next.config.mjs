/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "itin-dev.wanderlogstatic.com"
      }
    ]
  }
};

export default nextConfig;
