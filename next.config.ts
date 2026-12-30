import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      // Une seule adresse pour Google : sans « www ».
      { source: "/:path*", has: [{ type: "host", value: "www.passpassrestaurant.com" }], destination: "https://passpassrestaurant.com/:path*", permanent: true },
      // La scène d'accueil est désormais sur la page principale.
      { source: "/welcome", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
