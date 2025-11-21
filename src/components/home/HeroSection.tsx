// src/components/home/HeroSection.tsx
'use client';

import { useEffect, useState } from 'react';

const HeroSection = () => {
  const [distance, setDistance] = useState<string | null>(null);
  const [travelTime, setTravelTime] = useState<string | null>(null);

  // GAMING_ZONE_LAT et GAMING_ZONE_LNG ne sont plus utilisées directement,
  // mais la constante GAMING_ZONE_ADDRESS est utile.
  const GAMING_ZONE_ADDRESS = "Bastos, Avenue Kennedy, Yaoundé";

  useEffect(() => {
    // Puisque _position n'est plus utilisée, nous n'avons plus besoin de la déstructurer ni de la passer.
    // La fonction de succès est simplifiée.
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => { // Pas besoin de '(position)' ou '(_position)' si non utilisé
          // Valeurs simulées
          setDistance("3.2 km de vous (simulé)");
          setTravelTime("12 min (simulé)");
        },
        (error) => {
          console.error("Erreur de géolocalisation:", error);
          setDistance(null);
          setTravelTime(null);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      console.warn("Géolocalisation non supportée par le navigateur.");
      setDistance(null);
      setTravelTime(null);
    }
  }, []); // Aucune dépendance nécessaire pour ce useEffect simple

  const handleGetDirections = () => {
    // Utilise une URL de recherche Google Maps standard pour l'adresse textuelle.
    // C'est beaucoup plus robuste et évite l'erreur d'événement.
    const googleMapsSearchUrl = `http://googleusercontent.com/maps.google.com/8`;
    window.open(googleMapsSearchUrl, '_blank');
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center text-center text-white overflow-hidden">
      {/* Vidéo d'arrière-plan */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="/videos/hero-background.mp4" // Chemin vers ta vidéo (à placer dans `public/videos/`)
        autoPlay
        loop
        muted
        playsInline // Important pour autoplay sur mobile
      />

      {/* Overlay sombre */}
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-60 z-10"></div>

      {/* Contenu Hero */}
      <div className="relative z-20 p-4 max-w-4xl mx-auto">
        <h1 className="text-6xl font-extrabold text-yellow-400 drop-shadow-lg animate-fade-in-up">
          🎮 GAMING.ZONE
        </h1>
        <p className="mt-4 text-3xl font-semibold leading-tight animate-fade-in-up delay-100">
          L&apos;EXPÉRIENCE GAMING ULTIME À YAOUNDÉ
        </p>
        <p className="mt-6 text-xl text-gray-200 animate-fade-in-up delay-200">
          PC Gaming RTX 4080 | PS5 | VR | Arcade + Restaurant Gaming Intégré
        </p>

        <div className="mt-10 flex justify-center space-x-6 animate-fade-in-up delay-300">
          <button className="px-8 py-4 bg-yellow-400 text-black font-bold text-lg rounded-full shadow-lg hover:bg-yellow-500 transform hover:scale-105 transition-all duration-300">
            🎮 RÉSERVER MAINTENANT
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold text-lg rounded-full shadow-lg hover:bg-white hover:text-black transform hover:scale-105 transition-all duration-300">
            ▶️ DÉCOUVRIR
          </button>
        </div>

        {/* Bouton de géolocalisation intégré */}
        <div className="mt-8 text-lg text-gray-300 animate-fade-in-up delay-400">
          {distance && travelTime ? (
            <button
              onClick={handleGetDirections}
              className="flex items-center mx-auto space-x-2 p-3 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors cursor-pointer"
            >
              <span className="text-yellow-400">📍</span>
              <span>À {distance}</span>
              <span className="text-yellow-400 mx-2">|</span>
              <span>⏱️ {travelTime}</span>
              <span className="text-blue-400 ml-3">🧭 Itinéraire</span>
            </button>
          ) : (
            <button
              onClick={handleGetDirections}
              className="flex items-center mx-auto space-x-2 p-3 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors cursor-pointer"
            >
              <span>📍 {GAMING_ZONE_ADDRESS}</span>
              <span className="text-blue-400 ml-3">🧭 Itinéraire</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;