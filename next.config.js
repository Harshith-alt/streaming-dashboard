/** @type {import('next').NextConfig} */
const nextConfig = {
  // REMOVE the entire 'experimental' block if it exists.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        port: "",
        pathname: "/t/p/**",
      },
    ],
  },
};

module.exports = nextConfig;
