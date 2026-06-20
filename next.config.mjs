/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Allow remote product photos to be dropped in later (e.g. from Unsplash or a CDN).
    // Add the hostname of your image source here and you can use <Image src="https://..." />.
    // (The local SVG category artwork is served directly via `unoptimized` — see ProductCard.)
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
