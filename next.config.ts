// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Garde cette ligne si tu veux un export statique
  // Ajoutez cette ligne pour désactiver l'optimisation des images de Next.js
  // et utiliser les images telles quelles ou un CDN externe (comme Cloudinary ou Firebase Storage)
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;