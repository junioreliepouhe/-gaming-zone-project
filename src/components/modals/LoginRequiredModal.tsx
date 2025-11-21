// src/components/modals/LoginRequiredModal.tsx
'use client';

import React from 'react';
import { X, Lock, Check } from 'lucide-react';
import { useRouter } from 'next/navigation'; // Pour la redirection

interface LoginRequiredModalProps {
  isOpen: boolean; // Pour contrôler l'ouverture/fermeture de la modale
  onClose: () => void; // Fonction pour fermer la modale
}

const LoginRequiredModal: React.FC<LoginRequiredModalProps> = ({ isOpen, onClose }) => {
  const router = useRouter();

  if (!isOpen) return null; // Ne rend rien si la modale n'est pas ouverte

  const handleLoginClick = () => {
    onClose(); // Ferme la modale avant la redirection
    router.push('/login'); // Redirige vers la page de connexion
  };

  const handleRegisterClick = () => {
    onClose(); // Ferme la modale avant la redirection
    router.push('/register'); // Redirige vers la page d'inscription
  };

  return (
    // Conteneur principal de la modale (arrière-plan sombre et centrage)
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
      onClick={onClose} // Ferme la modale si on clique en dehors du contenu
    >
      {/* Contenu de la modale */}
      <div
        className="bg-gray-800 rounded-lg shadow-2xl p-8 max-w-md w-full relative border border-gray-700 transform transition-all duration-300 scale-95 opacity-0 animate-scale-in"
        onClick={(e) => e.stopPropagation()} // Empêche la fermeture de la modale si on clique sur son contenu
      >
        {/* Bouton pour fermer la modale */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Titre de la modale */}
        <h2 className="text-3xl font-extrabold text-white mb-6 flex items-center justify-center text-center">
          <Lock className="w-8 h-8 mr-3 text-yellow-400" /> CONNEXION REQUISE
        </h2>

        {/* Message explicatif */}
        <p className="text-gray-300 text-lg text-center mb-6">
          Pour réserver cette station et accéder à tous nos avantages, vous devez vous connecter ou créer un compte Gaming.Zone.
        </p>

        {/* Avantages d'un compte */}
        <div className="bg-gray-700 p-5 rounded-lg mb-8">
          <p className="text-yellow-400 font-semibold mb-3 text-lg">✅ Avantages d&apos;un compte :</p> {/* Corrigé ici */}
          <ul className="space-y-2 text-gray-200">
            <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-400 flex-shrink-0" /> Réservation rapide de vos sessions</li>
            <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-400 flex-shrink-0" /> Accumulation de points de fidélité</li>
            <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-400 flex-shrink-0" /> Accès à l&apos;historique de vos sessions</li> {/* Corrigé ici */}
            <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-400 flex-shrink-0" /> Promotions et offres exclusives</li>
            <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-400 flex-shrink-0" /> Participation aux tournois e-sport</li>
          </ul>
        </div>

        {/* Boutons d'action */}
        <div className="flex flex-col space-y-4">
          <button
            onClick={handleLoginClick}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-extrabold text-lg py-3 px-6 rounded-full shadow-md hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105"
          >
            SE CONNECTER
          </button>
          <button
            onClick={handleRegisterClick}
            className="w-full bg-gradient-to-r from-green-500 to-lime-500 text-white font-extrabold text-lg py-3 px-6 rounded-full shadow-md hover:from-green-600 hover:to-lime-600 transition-all duration-300 transform hover:scale-105"
          >
            CRÉER UN COMPTE
          </button>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Déjà membre ? Connectez-vous ci-dessus.
        </p>
      </div>
    </div>
  );
};

export default LoginRequiredModal;