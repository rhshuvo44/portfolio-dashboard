import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Mock data uses locally-generated SVG data URIs (see lib/placeholder.ts),
    // so no external domains are required for the dashboard to work offline.
    // Cloudinary is kept here for when the real backend is connected, since
    // that's the upload destination configured in the backend API.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
};

export default nextConfig;
