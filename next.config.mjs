/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentUpgrade: "latest",
    // Inline the (small, ~7KB gzipped) Tailwind stylesheet into the HTML so
    // first paint doesn't wait on a render-blocking CSS request.
    inlineCss: true,
  },
  images: {
    // AVIF first (roughly 20-30% smaller than WebP for these photos), WebP
    // for browsers without AVIF support.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
