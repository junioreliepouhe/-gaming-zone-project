// E:\gaming-zone-project\src\components\tournaments\TournamentCard.tsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
// IMPORTS INUTILES SUPPRIMÉS de date-fns
// import { parseISO, differenceInDays } from 'date-fns'; 

interface TournamentCardProps {
  id: string; // C'est le slug maintenant
  title: string;
  subtitle: string;
  description: string;
  date: string; // La date formatée (ex: "mercredi 8 octobre 2025 à 23:00")
  game: string;
  format: string; // Ex: "1 vs 1 - Élimination directe"
  prizePool: string; // Ex: "Total: 50.000 FCFA"
  daysLeft: number;
  progress: number;
  image: string; // Chemin de l'image (ex: /images/tournaments/eafc24-poster.jpg)
  platform: string; // Nouvelle prop, on l'utilise
  status: 'upcoming' | 'live' | 'finished'; // Pour la couleur du tag
}

const TournamentCard: React.FC<TournamentCardProps> = ({
  id,
  title,
  subtitle,
  description,
  date,
  game,
  format,
  prizePool,
  daysLeft,
  progress,
  image,
  platform, // Utilisé pour éviter l'avertissement
  status,
}) => {
  const isRegistrationOpen = status === 'upcoming' && daysLeft > 0; // Inscriptions ouvertes si upcoming et jours restants > 0

  return (
    <div className="bg-gray-900 rounded-lg shadow-lg overflow-hidden flex flex-col h-full transform transition-transform duration-300 hover:scale-105">
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={title}
          fill
          style={{ objectFit: 'cover' }}
          className="brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent p-4 flex items-end justify-between">
          <h3 className="text-xl font-bold text-white leading-tight">{title}</h3>
          {/* Tag de statut */}
          <span className={`px-2 py-1 text-xs font-bold rounded-full ${
            status === 'live' ? 'bg-red-600' : 
            status === 'upcoming' ? 'bg-green-600' : 'bg-gray-500'
          } text-white`}>
            {status === 'live' ? 'LIVE' : status === 'upcoming' ? 'À VENIR' : 'TERMINÉ'}
          </span>
        </div>
      </div>
      <div className="p-4 flex flex-col justify-between flex-grow">
        <p className="text-sm text-gray-400 mb-2">{subtitle} ({platform})</p> {/* Utilisé ici */}
        <p className="text-sm text-gray-300 mb-4">{description}</p>
        <ul className="text-sm text-gray-300 space-y-2 mb-4">
          <li className="flex items-center">
            <span className="text-yellow-400 mr-2">📅</span> {date}
          </li>
          <li className="flex items-center">
            <span className="text-yellow-400 mr-2">🎮</span> {game}
          </li>
          <li className="flex items-center">
            <span className="text-yellow-400 mr-2">🥇</span> {format}
          </li>
          <li className="flex items-center">
            <span className="text-yellow-400 mr-2">💰</span> {prizePool}
          </li>
          {status === 'upcoming' && daysLeft > 0 && ( // Affiche les jours restants seulement si "upcoming" et > 0
            <li className="flex items-center">
                <span className="text-yellow-400 mr-2">⏳</span> Dans {daysLeft} jour{daysLeft > 1 ? 's' : ''}
            </li>
          )}
        </ul>

        {/* Barre de progression */}
        <div className="mb-4">
          <p className="text-xs text-gray-400 mb-1">Participants: {progress.toFixed(0)}% rempli</p>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-purple-500 h-2 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Boutons */}
        <div className="mt-auto space-y-2">
          <Link href={`/tournois/${id}`} legacyBehavior>
            <a className="block w-full text-center bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded transition-colors">
              Voir les détails
            </a>
          </Link>
          {isRegistrationOpen ? (
            <button className="w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-2 px-4 rounded transition-colors">
              S&apos;inscrire au tournoi
            </button>
          ) : (
            <button disabled className="w-full bg-gray-500 text-gray-300 font-bold py-2 px-4 rounded cursor-not-allowed">
              Inscriptions fermées
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TournamentCard;