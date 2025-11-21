// E:\gaming-zone-project\src\components\location\HeaderLocation.tsx
'use client';

import React from 'react';
// --- CORRECTION ICI : Suppression des imports inutilisés ---
// import Link from 'next/link'; // Supprimé
import { /* MapPin, */ Phone, Compass } from 'lucide-react'; // MapPin supprimé

const HeaderLocation: React.FC = () => {
  // Coordonnées de Gaming.Zone pour l'itinéraire (Rond Point Nlongkack, Palais des Congrès)
  const GAMING_ZONE_LAT = 3.8821; 
  const GAMING_ZONE_LNG = 11.5167;
  const GAMING_ZONE_ADDRESS_ENCODED = encodeURIComponent("Gaming.Zone, Rond Point Nlongkack, au niveau du Palais des Congrès, Yaoundé, Cameroun"); // Mise à jour de l'adresse pour plus de précision

  const handleGetDirections = () => {
    // Tente d'utiliser la géolocalisation pour un itinéraire précis
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;
        // Ouvre Google Maps avec l'itinéraire depuis la position de l'utilisateur
        // J'ai aussi corrigé le formatage de l'URL pour Google Maps ici.
        // C'est `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${GAMING_ZONE_LAT},${GAMING_ZONE_LNG}&travelmode=driving`
        window.open(`https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${GAMING_ZONE_LAT},${GAMING_ZONE_LNG}&travelmode=driving`, '_blank');
      }, (error) => {
        // Si géolocalisation refusée, ouvre avec une recherche simple
        console.error("Erreur de géolocalisation:", error);
        window.open(`https://www.google.com/maps/search/?api=1&query=${GAMING_ZONE_ADDRESS_ENCODED}`, '_blank');
      });
    } else {
      // Si le navigateur ne supporte pas la géolocalisation
      window.open(`https://www.google.com/maps/search/?api=1&query=${GAMING_ZONE_ADDRESS_ENCODED}`, '_blank');
    }
  };

  const handleCall = () => {
    window.location.href = 'tel:+2376XXXXXXXXX'; // Remplace par le vrai numéro
  };

  return (
    <section className="text-center relative overflow-hidden h-[70vh] flex items-center justify-center mb-20 rounded-xl shadow-2xl border border-purple-800">
      {/* Image de fond (Placeholder ou une vraie photo de Nlongkack si disponible) */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30" 
        style={{ 
          backgroundImage: 'url(/images/yaounde-nlongkack-aerial.jpg)', // Image aérienne de Yaoundé Nlongkack
          backgroundAttachment: 'fixed'
        }}
      ></div>
      {/* Overlay pour la lisibilité */}
      <div className="absolute inset-0 bg-black opacity-40"></div>
      
      <div className="relative z-10 p-4">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight animate-fade-in" style={{
          textShadow: '0 0 15px rgba(167, 139, 250, 0.7), 0 0 30px rgba(244, 114, 182, 0.5)'
        }}>
          📍 VENEZ NOUS RENDRE VISITE
        </h1>
        <div className="h-1 bg-purple-500 w-2/3 mx-auto mb-8 rounded-full animate-grow-width delay-100"></div>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-6 animate-fade-in delay-200">
          **Gaming.Zone** - Rond Point Nlongkack, au niveau du Palais des Congrès, Yaoundé
        </p>
        <p className="text-lg md:text-xl text-gray-300 mb-10 animate-fade-in delay-300">
          Ouvert <span className="text-green-400 font-bold">24h/24 - 7j/7</span> - Parking gratuit et sécurisé
        </p>

        <div className="flex flex-wrap justify-center gap-6 animate-fade-in delay-400">
          <button 
            onClick={handleGetDirections}
            className="bg-purple-600 hover:bg-purple-700 text-white font-extrabold py-4 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
          >
            <Compass className="w-6 h-6 mr-3" /> ITINÉRAIRE GPS
          </button>
          <button 
            onClick={handleCall}
            className="bg-green-500 hover:bg-green-600 text-white font-extrabold py-4 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
          >
            <Phone className="w-6 h-6 mr-3" /> APPELER
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeaderLocation;