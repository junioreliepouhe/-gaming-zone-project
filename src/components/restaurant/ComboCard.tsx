// src/components/restaurant/ComboCard.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { Combo } from '@/types/restaurant';
// 'GamingConsole' remplacé par 'Gamepad2' qui est une icône existante.
import { Gamepad2, Tag, CheckCircle, Lightbulb, ShoppingCart, AlertTriangle } from 'lucide-react';

interface ComboCardProps {
  combo: Combo;
  onAddToCart: (quantity: number) => void;
  isLoggedIn: boolean; // Pour afficher l'avertissement de connexion
}

const ComboCard: React.FC<ComboCardProps> = ({ combo, onAddToCart, isLoggedIn }) => {
  const savings = combo.originalPrice - combo.comboPrice;

  const handleAddToCart = () => {
    if (isLoggedIn) {
      onAddToCart(1); // Les combos sont généralement ajoutés en quantité de 1
    } else {
      alert("Veuillez vous connecter pour commander ce combo."); // Message temporaire, la modale prendra le relais
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-purple-700 flex flex-col">
      {/* Image du combo */}
      <div className="relative w-full h-48 bg-gray-700 flex-shrink-0">
        <Image
          src={combo.imageUrl}
          alt={combo.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={{ objectFit: 'cover' }}
          className="rounded-t-lg"
        />
        {combo.isPopular && (
          <span className="absolute top-2 left-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full flex items-center">
            <Lightbulb className="w-4 h-4 mr-1" /> Populaire
          </span>
        )}
        {savings > 0 && (
          <span className="absolute bottom-2 right-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-bold px-3 py-1 rounded-full flex items-center">
            <Tag className="w-4 h-4 mr-1" /> Économisez {savings.toLocaleString()} FCFA !
          </span>
        )}
      </div>

      {/* Détails du combo */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-purple-400 mb-2 flex items-center">
            <Gamepad2 className="w-6 h-6 mr-2" /> {combo.name} {/* Icône corrigée */}
        </h3>
        <p className="text-gray-300 text-sm mb-4 flex-grow">{combo.description}</p>

        <div className="flex justify-between items-baseline mb-4">
          <p className="text-xl text-gray-400 line-through mr-2">{combo.originalPrice.toLocaleString()} FCFA</p>
          <p className="text-4xl font-extrabold text-white">{combo.comboPrice.toLocaleString()} FCFA</p>
        </div>

        <div className="bg-gray-700 p-3 rounded-md mb-4">
            <h4 className="text-lg font-semibold text-gray-200 mb-2">Inclus dans ce combo :</h4>
            <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
                {combo.items.map((item, index) => (
                    <li key={index} className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-400 flex-shrink-0" />
                        {item.quantity && item.quantity > 1 ? `${item.quantity}x ` : ''}
                        {item.name}
                        {item.durationHours && ` (${item.durationHours}h)`}
                    </li>
                ))}
            </ul>
        </div>


        {/* Bouton de commande */}
        <div className="flex flex-col mt-auto pt-4 border-t border-gray-700">
          <button
            onClick={handleAddToCart}
            className={`w-full py-3 rounded-lg font-bold text-lg flex items-center justify-center transition-all duration-300 shadow-md
              bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white`}
          >
            <ShoppingCart className="w-5 h-5 mr-3" /> COMMANDER LE COMBO
          </button>
          {!isLoggedIn && (
            <p className="text-red-400 text-center text-sm mt-2 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 mr-1" /> Connexion requise pour commander
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComboCard;