// src/components/restaurant/MenuItemCard.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MenuItem } from '@/types/restaurant';
// L'icône 'Heart' a été retirée car elle n'était pas utilisée.
import { Star, Clock, Package, Salad, Plus, Minus, ShoppingCart, AlertTriangle, CheckCircle } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (quantity: number) => void;
  isLoggedIn: boolean; // Pour afficher l'avertissement de connexion
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onAddToCart, isLoggedIn }) => {
  const [quantity, setQuantity] = useState(1);
  const stockAvailable = item.stock > 0;
  const isLowStock = item.stock > 0 && item.stock <= 5;

  const handleAddToCart = () => {
    if (isLoggedIn) {
      if (stockAvailable) {
        onAddToCart(quantity);
        setQuantity(1); // Réinitialiser la quantité après ajout au panier
      } else {
        alert("Cet article est en rupture de stock !");
      }
    } else {
      // La modale de connexion sera gérée par la page parente
      alert("Veuillez vous connecter pour commander."); // Message temporaire, la modale prendra le relais
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-700 flex flex-col">
      {/* Image du plat */}
      <div className="relative w-full h-48 bg-gray-700 flex-shrink-0">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={{ objectFit: 'cover' }}
          className="rounded-t-lg"
        />
        {item.isVegetarian && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center">
            <Salad className="w-4 h-4 mr-1" /> Végé
          </span>
        )}
        {item.isHalal && (
          <span className="absolute top-2 left-2 md:left-auto md:right-2 bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center">
            <CheckCircle className="w-4 h-4 mr-1" /> Halal
          </span>
        )}
        {item.isGlutenFree && (
          <span className="absolute top-2 left-2 md:left-auto md:right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center">
            GF
          </span>
        )}
        {item.stock <= 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
            <span className="text-red-500 text-xl font-bold flex items-center">
              <AlertTriangle className="w-6 h-6 mr-2" /> Rupture de stock
            </span>
          </div>
        )}
      </div>

      {/* Détails du plat */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-yellow-400 mb-2">{item.name}</h3>
        <p className="text-gray-300 text-sm mb-4 flex-grow">{item.description}</p>

        <div className="flex justify-between items-center mb-4">
          <p className="text-3xl font-extrabold text-white">{item.price.toLocaleString()} FCFA</p>
          <div className="flex items-center text-gray-400 text-sm">
            <Star className="w-4 h-4 text-yellow-400 mr-1" /> {item.averageRating.toFixed(1)}/5 ({item.reviewCount} avis)
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-gray-400 text-sm mb-4">
          <p className="flex items-center">
            <Package className="w-4 h-4 mr-2" /> Stock :{' '}
            <span className={`font-semibold ml-1 ${isLowStock ? 'text-orange-400' : (stockAvailable ? 'text-green-500' : 'text-red-500')}`}>
              {stockAvailable ? `${item.stock} dispo` : 'Rupture'}
            </span>
          </p>
          <p className="flex items-center">
            <Clock className="w-4 h-4 mr-2" /> Prép. : {item.preparationTimeMinutes} min
          </p>
        </div>

        {/* Contrôles de quantité et Ajout au panier */}
        <div className="flex flex-col mt-auto pt-4 border-t border-gray-700">
          <div className="flex items-center justify-center mb-4 bg-gray-700 rounded-full p-1 w-fit mx-auto">
            <button
              onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
              className="p-2 rounded-full hover:bg-gray-600 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={quantity <= 1 || !stockAvailable}
            >
              <Minus className="w-5 h-5" />
            </button>
            <span className="mx-4 text-xl font-bold text-white w-8 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(prev => Math.min(item.stock, prev + 1))}
              className="p-2 rounded-full hover:bg-gray-600 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={quantity >= item.stock || !stockAvailable}
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className={`w-full py-3 rounded-lg font-bold text-lg flex items-center justify-center transition-all duration-300 shadow-md
              ${stockAvailable
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
            disabled={!stockAvailable}
          >
            <ShoppingCart className="w-5 h-5 mr-3" /> AJOUTER AU PANIER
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

export default MenuItemCard;