/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // All media is local in /public, so no remote patterns are required.
    formats: ['image/avif', 'image/webp'],
  },
};
export default nextConfig;
