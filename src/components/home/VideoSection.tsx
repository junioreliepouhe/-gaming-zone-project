// src/components/home/VideoSection.tsx
'use client'; // <-- AJOUTER CETTE LIGNE

import React from 'react';
import { PlayCircle, Eye, ThumbsUp } from 'lucide-react';

// Définition d'un type pour les données de la vidéo (reste inchangée)
interface VideoData {
  id: number;
  title: string;
  description: string;
  duration: string;
  views: string;
  likes: string;
  thumbnailUrl: string; // Lien vers le thumbnail ou ID YouTube
}

// Données statiques pour le design (restent inchangées)
const DUMMY_VIDEOS: VideoData[] = [
  {
    id: 1,
    title: "Tour Virtuel 360°",
    description: "Découvrez nos espaces gaming premium",
    duration: "3:45",
    views: "1.2K",
    likes: "98%",
    thumbnailUrl: "/images/video-thumb-1.jpg",
  },
  {
    id: 2,
    title: "Tournoi FIFA 24 Highlights",
    description: "Revivez les meilleurs moments",
    duration: "2:30",
    views: "890",
    likes: "95%",
    thumbnailUrl: "/images/video-thumb-2.jpg",
  },
  {
    id: 3,
    title: "Témoignages Clients",
    description: "Ce que nos gamers pensent de nous",
    duration: "4:12",
    views: "1.5K",
    likes: "99%",
    thumbnailUrl: "/images/video-thumb-3.jpg",
  },
];

// VideoCard reste inchangée, elle n'a pas besoin de 'use client' séparé si son parent l'a
const VideoCard = ({ video }: { video: VideoData }) => {
  const handleClick = () => {
    // TODO: Afficher la modal vidéo plein écran au clic
    console.log(`Lecture de la vidéo: ${video.title}`);
  };

  return (
    <div
      className="bg-gray-800 rounded-xl overflow-hidden shadow-xl transform hover:scale-[1.02] transition duration-300 cursor-pointer border-2 border-gray-700 hover:border-yellow-400"
      onClick={handleClick}
    >
      <div className="relative h-48 bg-cover bg-center" style={{ backgroundImage: `url(${video.thumbnailUrl})` }}>
        {/* Overlay pour le bouton Play */}
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
          <PlayCircle className="w-16 h-16 text-yellow-400 hover:text-white transition-colors animate-pulse" fill="rgba(0,0,0,0.5)" strokeWidth={1} />
        </div>
        {/* Durée de la vidéo */}
        <span className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-xs px-2 py-1 rounded text-white font-mono">
          {video.duration}
        </span>
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-yellow-400">{video.title}</h3>
        <p className="mt-1 text-sm text-gray-300 italic">&quot;{video.description}&quot;</p>
        <div className="mt-3 flex justify-between text-xs text-gray-400">
          <span className="flex items-center">
            <Eye className="w-4 h-4 mr-1 text-blue-400" /> {video.views} vues
          </span>
          <span className="flex items-center">
            <ThumbsUp className="w-4 h-4 mr-1 text-green-400" /> {video.likes}
          </span>
        </div>
      </div>
    </div>
  );
};

// VideoSection est maintenant un Client Component
const VideoSection = () => {
  return (
    <section className="py-20 bg-gray-900 border-t border-b border-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-white mb-12">
          🎬 VIDÉOS PUBLICITAIRES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DUMMY_VIDEOS.map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
        
        <p className="mt-10 text-center text-sm text-gray-500 italic">
          💡 Note Admin : Le nombre de vidéos est modifiable via le panneau d&apos;administration (3 minimum, 10 maximum).
        </p>
      </div>
    </section>
  );
};

export default VideoSection;