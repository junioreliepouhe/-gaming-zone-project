// src/components/home/GallerySection.tsx
'use client'; // Ce composant aura de l'interactivité (modal, survol)

import React, { useState } from 'react';
import Image from 'next/image'; // Composant Image optimisé de Next.js
import { ZoomIn, XCircle } from 'lucide-react'; // Icônes

// Définition d'un type pour les données de la photo
interface PhotoData {
  id: number;
  src: string; // Chemin vers l'image
  alt: string; // Texte alternatif
  category: string; // Catégorie (ex: "PC Gaming", "VR", "Arcade")
}

// Données statiques pour le design (à remplacer par la lecture de Firebase)
const DUMMY_PHOTOS: PhotoData[] = [
  { id: 1, src: '/images/gallery/pc-gaming-1.jpg', alt: 'Setup PC Gaming RTX 4080', category: 'PC Gaming' },
  { id: 2, src: '/images/gallery/vr-setup.jpg', alt: 'Expérience Réalité Virtuelle', category: 'VR' },
  { id: 3, src: '/images/gallery/arcade-zone.jpg', alt: 'Zone Arcade Rétro', category: 'Arcade' },
  { id: 4, src: '/images/gallery/console-area.jpg', alt: 'Espace Consoles PS5', category: 'Consoles' },
  { id: 5, src: '/images/gallery/restaurant-area.jpg', alt: 'Coin Restaurant Gaming', category: 'Restaurant' },
  { id: 6, src: '/images/gallery/event-1.jpg', alt: 'Événement Gaming en cours', category: 'Événements' },
  { id: 7, src: '/images/gallery/pc-gaming-2.jpg', alt: 'Poste Gaming moderne', category: 'PC Gaming' },
  { id: 8, src: '/images/gallery/vr-game.jpg', alt: 'Joueur en réalité virtuelle', category: 'VR' },
  { id: 9, src: '/images/gallery/snack-bar.jpg', alt: 'Snack Bar Gaming.Zone', category: 'Restaurant' },
];

const GallerySection = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoData | null>(null);

  return (
    <section className="py-20 bg-gray-950">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-white mb-12">
          📸 NOTRE GALERIE PHOTOS
        </h2>

        {/* Grille des photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {DUMMY_PHOTOS.map(photo => (
            <div
              key={photo.id}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg border border-gray-700"
              onClick={() => setSelectedPhoto(photo)}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={600} // Largeur fixe pour les vignettes
                height={400} // Hauteur fixe pour les vignettes
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-300"
              />
              {/* Overlay au survol */}
              <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-center">
                  <ZoomIn className="w-12 h-12 text-yellow-400 mb-2" />
                  <p className="text-lg font-semibold text-white">{photo.category}</p>
                  <p className="text-sm text-gray-300">{photo.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal de la photo agrandie */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedPhoto(null)} // Fermer en cliquant à l'extérieur
          >
            <div
              className="relative bg-gray-900 rounded-lg shadow-2xl max-w-3xl w-full p-4"
              onClick={(e) => e.stopPropagation()} // Empêcher la propagation pour ne pas fermer en cliquant sur l'image
            >
              <button
                className="absolute top-2 right-2 text-white hover:text-yellow-400 transition-colors"
                onClick={() => setSelectedPhoto(null)}
              >
                <XCircle className="w-8 h-8" />
              </button>
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                width={900} // Largeur plus grande pour la modal
                height={600} // Hauteur plus grande pour la modal
                className="w-full h-auto rounded-md"
              />
              <div className="mt-4 text-center">
                <h3 className="text-2xl font-bold text-yellow-400">{selectedPhoto.alt}</h3>
                <p className="text-gray-300 mt-1">{selectedPhoto.category}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;