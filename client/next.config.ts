import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Only these websites can send pictures that Next.js resizes (see components/safe-image.tsx)
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
}

export default nextConfig
