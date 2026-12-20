/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    // Keep resized images for a week instead of remaking them every few hours. If you replace a photo, give it a new file name.
    minimumCacheTTL: 60 * 60 * 24 * 7,
  },
};

export default nextConfig;
