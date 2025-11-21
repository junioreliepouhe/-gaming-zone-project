// src/components/services/ServiceCard.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ChevronLeft, ChevronRight, ZoomIn, Star, Check, X, Info, Gamepad2, Package, Clock,
  ChevronDown, AlertTriangle, Headset, Zap
} from 'lucide-react';
import { ServiceData } from '@/types'; // Importe le type de données défini
import { formatCurrency } from '@/utils/helpers'; // Helper pour formater la monnaie


// Composant pour l'affichage d'une étoile
const RatingStars: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-500'
          }`}
        />
      ))}
    </div>
  );
};

// Carrousel d'images
const ImageCarousel: React.FC<{ photos: string[] }> = ({ photos }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const nextPhoto = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + photos.length) % photos.length);
  };

  return (
    <div className="relative w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-xl">
      <Image
        src={photos[currentIndex]}
        alt={`Photo ${currentIndex + 1}`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 ease-in-out"
        priority={currentIndex === 0} // Charge la première image en priorité
      />

      {/* Flèches de navigation */}
      {photos.length > 1 && (
        <>
          <button
            onClick={prevPhoto}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 p-2 rounded-full text-white hover:bg-opacity-75 transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextPhoto}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 p-2 rounded-full text-white hover:bg-opacity-75 transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Indicateurs de position */}
      {photos.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
          {photos.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full ${
                index === currentIndex ? 'bg-yellow-400' : 'bg-gray-400 opacity-70'
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      )}

      {/* Bouton Agrandir */}
      <button
        onClick={() => setLightboxOpen(true)}
        className="absolute bottom-4 right-4 bg-black bg-opacity-60 text-white p-2 rounded-full hover:bg-opacity-80 transition-colors flex items-center text-sm z-10"
      >
        <ZoomIn className="w-4 h-4 mr-1" /> Agrandir
      </button>

      {/* Lightbox pour agrandir l'image */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-50"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 text-white hover:text-yellow-400 transition-colors z-50"
            >
              <X className="w-8 h-8" />
            </button>
            <Image
              src={photos[currentIndex]}
              alt={`Photo agrandie ${currentIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

// Définition de l'interface des props mise à jour
interface ServiceCardProps {
  service: ServiceData;
  onReserveClick: (serviceId: string) => void; // Fonction appelée au clic sur Réserver
  isLoggedIn: boolean; // État de connexion de l'utilisateur
}

// Le composant principal ServiceCard (mise à jour de la signature des props)
const ServiceCard: React.FC<ServiceCardProps> = ({ service, onReserveClick, isLoggedIn }) => {
  const [showFullGamesList, setShowFullGamesList] = useState(false);
  const [showFullInfo, setShowFullInfo] = useState(false);
  const [showFullReviews, setShowFullReviews] = useState(false);

  // Déterminer la couleur et l'icône de disponibilité
  const getAvailabilityStatus = () => {
    switch (service.availabilityStatus) {
      case 'available':
        return { text: `Disponible maintenant (${service.availableStations} postes libres)`, color: 'text-green-500', icon: <Check className="w-5 h-5 mr-2" /> };
      case 'limited':
        return { text: `Places limitées (${service.availableStations} postes libres)`, color: 'text-yellow-500', icon: <AlertTriangle className="w-5 h-5 mr-2" /> };
      case 'full':
        return { text: 'Complet aujourd\'hui', color: 'text-red-500', icon: <X className="w-5 h-5 mr-2" /> };
      case 'maintenance':
        return { text: 'Hors service (maintenance)', color: 'text-gray-500', icon: <Info className="w-5 h-5 mr-2" /> };
      default:
        return { text: 'Statut inconnu', color: 'text-gray-500', icon: <Info className="w-5 h-5 mr-2" /> };
    }
  };

  const status = getAvailabilityStatus();

  return (
    <div className="bg-gray-900 rounded-lg shadow-2xl overflow-hidden border border-gray-700 hover:border-yellow-400 transition-all duration-300 transform hover:-translate-y-1">
      <div className="p-6">
        <h2 className="text-3xl font-extrabold text-white mb-4 flex items-center">
          {service.name}
          {service.type === 'PC Gaming' && <Gamepad2 className="w-7 h-7 ml-3 text-yellow-400" />}
          {/* CHEMIN CORRIGÉ pour PlayStation icon */}
          {service.type === 'PlayStation' && <Image src="/images/icons/playstation-icon.png" alt="PS" width={28} height={28} className="ml-3" />}
          {/* CHEMIN CORRIGÉ pour Xbox icon */}
          {service.type === 'Xbox' && <Image src="/images/icons/xbox-icon.png" alt="Xbox" width={28} height={28} className="ml-3" />}
          {service.type === 'VR' && <Headset className="w-7 h-7 ml-3 text-yellow-400" />}
          {service.type === 'Arcade' && <Zap className="w-7 h-7 ml-3 text-yellow-400" />}
        </h2>
        {service.description && (
            <p className="text-gray-400 text-lg mb-6">{service.description}</p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Carrousel Photos */}
          <ImageCarousel photos={service.photos} />

          {/* Détails à droite des photos */}
          <div>
            {/* Popularité */}
            <div className="flex items-center mb-4">
              <RatingStars rating={service.popularityRating} />
              <span className="ml-2 text-yellow-400 text-lg font-semibold">{service.popularityRating.toFixed(1)}/5</span>
              <span className="ml-2 text-gray-400 text-sm">({service.reviewCount} avis clients)</span>
            </div>

            {/* Tarifs */}
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <Package className="w-5 h-5 mr-2 text-yellow-400" /> TARIFS :
            </h3>
            <ul className="list-disc list-inside text-gray-300 mb-6 space-y-2">
              {service.hourlyPackages.map((pkg, index) => (
                <li key={index} className="text-lg">
                  <span className="font-semibold">{pkg.hours} heure{pkg.hours > 1 ? 's' : ''} : {formatCurrency(pkg.price)}</span>
                  {pkg.savings && <span className="ml-2 text-green-400">(économie {formatCurrency(pkg.savings)})</span>}
                </li>
              ))}
            </ul>

            {/* Disponibilité */}
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-yellow-400" /> DISPONIBILITÉ :
            </h3>
            <p className={`flex items-center font-semibold text-lg ${status.color} mb-2`}>
              {status.icon} {status.text}
            </p>
            {service.nextAvailability && service.nextAvailability.length > 0 && (
              <ul className="list-disc list-inside text-gray-400 text-sm mt-2">
                {service.nextAvailability.map((avail, index) => (
                  <li key={index}>{avail}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Spécifications Techniques */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-white mb-4">💻 SPÉCIFICATIONS TECHNIQUES</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-gray-300">
            {service.specifications.map((spec, index) => (
              <div key={index}>
                <p className="font-semibold text-lg text-yellow-300">{spec.name} :</p>
                <ul className="list-disc list-inside ml-4 space-y-1 text-base">
                  {spec.details.map((detail, detailIndex) => (
                    <li key={detailIndex}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Jeux Installés */}
        <div className="mb-8 p-6 bg-gray-800 rounded-lg border border-gray-700">
          <button
            onClick={() => setShowFullGamesList(!showFullGamesList)}
            className="w-full flex justify-between items-center text-xl font-bold text-white hover:text-yellow-400 transition-colors"
          >
            <span>🎮 JEUX INSTALLÉS ({service.totalGames} jeux)</span>
            <ChevronDown className={`w-6 h-6 transform transition-transform ${showFullGamesList ? 'rotate-180' : 'rotate-0'}`} />
          </button>
          {showFullGamesList && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-gray-300">
              {service.gamesInstalled.map((cat, index) => (
                <div key={index}>
                  <p className="font-semibold text-lg text-yellow-300 mb-2">{cat.category} ({cat.games.length} jeux) :</p>
                  <ul className="list-disc list-inside ml-4 space-y-1 text-base">
                    {cat.games.map((game, gameIndex) => (
                      <li key={gameIndex}>{game}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="col-span-full mt-4 italic text-gray-400 text-sm">
                💡 Jeu pas installé ? Demandez-nous, on l&apos;installe !
              </p>
            </div>
          )}
        </div>

        {/* Informations Complémentaires */}
        <div className="mb-8 p-6 bg-gray-800 rounded-lg border border-gray-700">
          <button
            onClick={() => setShowFullInfo(!showFullInfo)}
            className="w-full flex justify-between items-center text-xl font-bold text-white hover:text-yellow-400 transition-colors"
          >
            <span>ℹ️ INFORMATIONS COMPLÉMENTAIRES</span>
            <ChevronDown className={`w-6 h-6 transform transition-transform ${showFullInfo ? 'rotate-180' : 'rotate-0'}`} />
          </button>
          {showFullInfo && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-gray-300">
              <ul className="list-disc list-inside space-y-1">
                {service.additionalInfo.map((info, index) => (
                  <li key={index} className="flex items-center"><Check className="w-4 h-4 mr-2 text-green-400 flex-shrink-0" />{info}</li>
                ))}
              </ul>
              {service.usageStatistics && (
                <div>
                  <p className="font-semibold text-lg text-yellow-300 mt-4 md:mt-0">📊 STATISTIQUES D&apos;UTILISATION :</p>
                  <ul className="list-disc list-inside ml-4 space-y-1 text-base">
                    {service.usageStatistics.occupationRate && <li>Taux d&apos;occupation : {service.usageStatistics.occupationRate}% (très populaire)</li>}
                    {service.usageStatistics.avgSessionTime && <li>Temps moyen session : {service.usageStatistics.avgSessionTime}</li>}
                    {service.usageStatistics.mostPlayedGame && <li>Jeu le plus joué : {service.usageStatistics.mostPlayedGame}</li>}
                    {service.usageStatistics.recommendedFor && service.usageStatistics.recommendedFor.length > 0 && (
                      <li>Recommandé pour : {service.usageStatistics.recommendedFor.join(', ')}</li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Derniers Avis Clients */}
        {service.clientReviews && service.clientReviews.length > 0 && (
          <div className="mb-8 p-6 bg-gray-800 rounded-lg border border-gray-700">
            <button
              onClick={() => setShowFullReviews(!showFullReviews)}
              className="w-full flex justify-between items-center text-xl font-bold text-white hover:text-yellow-400 transition-colors"
            >
              <span>💬 DERNIERS AVIS CLIENTS ({service.reviewCount} avis)</span>
              <ChevronDown className={`w-6 h-6 transform transition-transform ${showFullReviews ? 'rotate-180' : 'rotate-0'}`} />
            </button>
            {showFullReviews && (
              <div className="mt-4 space-y-4">
                {service.clientReviews.map((review, index) => (
                  <div key={index} className="border-b border-gray-700 pb-4 last:border-b-0">
                    <div className="flex items-center mb-2">
                      <RatingStars rating={review.rating} />
                      <span className="ml-2 font-semibold text-white">{review.author}</span>
                      <span className="ml-auto text-sm text-gray-500">{review.timeAgo}</span>
                    </div>
                    {/* Correction ici : utilisation d'un template literal pour les guillemets */}
                    <p className="text-gray-300 italic">{`"${review.comment}"`}</p>
                  </div>
                ))}
                <p className="text-center mt-4 text-gray-400">
                  [Voir tous les avis ({service.reviewCount})]
                </p>
              </div>
            )}
          </div>
        )}

        {/* Bouton Réserver (avec l'action et l'état de connexion) */}
        <div className="mt-8 pt-6 border-t border-gray-700 text-center">
          <button
            onClick={() => onReserveClick(service.id)}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-extrabold text-xl py-4 px-12 rounded-full shadow-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105"
          >
            🎮 RÉSERVER MAINTENANT
          </button>
          {!isLoggedIn && (
            <p className="mt-3 text-red-400 text-sm font-medium">
              ⚠️ Connexion requise pour réserver
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;