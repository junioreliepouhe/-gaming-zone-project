// src/components/restaurant/ShoppingCartSidebar.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { ShoppingCart, Minus, Plus, X, AlertTriangle, ChevronRight } from 'lucide-react';
import { ShoppingCart as ShoppingCartType, CartItem } from '@/types/restaurant';

interface ShoppingCartSidebarProps {
  cart: ShoppingCartType;
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
  isLoggedIn: boolean;
  isCartOpen: boolean;       // Nouvelle prop pour contrôler l'ouverture
  onCloseCart: () => void;   // Nouvelle prop pour fermer le panier
}

const ShoppingCartSidebar: React.FC<ShoppingCartSidebarProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  isLoggedIn,
  isCartOpen,
  onCloseCart, // Destructure la nouvelle prop
}) => {
  return (
    // La sidebar est maintenant gérée différemment :
    // - Sur mobile: fixed, overlay coulissant
    // - Sur desktop: fait partie du flux flex, largeur fixe
    <aside className={`
      bg-gray-900 border-l border-gray-800 shadow-2xl p-6 pt-24 md:pt-28 flex flex-col z-40
      // Comportement Mobile (par défaut)
      fixed top-0 right-0 h-screen w-full
      transform transition-transform duration-300
      ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}

      // Comportement Desktop (md et plus)
      md:relative md:translate-x-0 md:w-96 md:flex-shrink-0
      ${!isCartOpen && 'md:hidden'} // Masque complètement la sidebar sur desktop si isCartOpen est false
    `}>

      {/* Bouton pour fermer le panier (visible sur mobile, caché sur desktop) */}
      <button
        onClick={onCloseCart}
        className="absolute top-4 right-4 md:hidden text-gray-400 hover:text-white transition-colors p-2 rounded-full bg-gray-800 hover:bg-gray-700 z-50"
        aria-label="Fermer le panier"
      >
        <X className="w-6 h-6" />
      </button>

      <h2 className="text-3xl font-bold text-yellow-400 mb-6 flex items-center">
        <ShoppingCart className="w-8 h-8 mr-3" /> Votre Panier ({cart.items.length})
      </h2>

      {cart.items.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-grow text-gray-400 text-lg">
          <ShoppingCart className="w-16 h-16 mb-4 text-gray-600" />
          <p>Votre panier est vide pour le moment.</p>
          <p>Ajoutez des plats ou des combos !</p>
        </div>
      ) : (
        <>
          {/* Liste des articles du panier */}
          <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
            {cart.items.map((item: CartItem) => (
              <div key={item.id} className="flex items-center bg-gray-800 rounded-lg p-3 mb-4 shadow-md">
                <div className="relative w-16 h-16 flex-shrink-0 mr-4">
                  <Image
                    src={item.imageUrl || '/images/restaurant/default-item.jpg'}
                    alt={item.name}
                    fill
                    sizes="64px"
                    style={{ objectFit: 'cover' }}
                    className="rounded-md"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="text-white font-semibold text-lg">{item.name}</h4>
                  <p className="text-gray-400 text-sm">{item.price.toLocaleString()} FCFA / unité</p>
                  <div className="flex items-center mt-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="p-1 rounded-full hover:bg-gray-700 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="mx-2 text-white font-medium w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 rounded-full hover:bg-gray-700 text-white transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end ml-4">
                  <p className="text-lg font-bold text-yellow-400 mb-1">{(item.price * item.quantity).toLocaleString()} FCFA</p>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-gray-500 hover:text-red-500 transition-colors p-1 rounded-full"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Résumé du panier */}
          <div className="mt-6 pt-6 border-t border-gray-700">
            <div className="flex justify-between text-gray-300 mb-2">
              <span>Sous-total :</span>
              <span>{cart.subtotal.toLocaleString()} FCFA</span>
            </div>
            <div className="flex justify-between text-gray-300 mb-4">
              <span>Livraison :</span>
              <span className="text-green-500">{cart.deliveryFee === 0 ? 'Gratuite' : `${cart.deliveryFee.toLocaleString()} FCFA`}</span>
            </div>
            <div className="flex justify-between items-center text-white text-2xl font-bold mb-6">
              <span>TOTAL :</span>
              <span className="text-yellow-400">{cart.total.toLocaleString()} FCFA</span>
            </div>

            <button
              onClick={onCheckout}
              className={`w-full py-4 rounded-lg font-bold text-xl flex items-center justify-center transition-all duration-300 shadow-lg
                ${isLoggedIn && cart.items.length > 0
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                }`}
              disabled={!isLoggedIn || cart.items.length === 0}
            >
              VALIDER LA COMMANDE <ChevronRight className="w-6 h-6 ml-3" />
            </button>
            {!isLoggedIn && (
              <p className="text-red-400 text-center text-sm mt-3 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 mr-1" /> Connexion requise pour valider
              </p>
            )}
            {cart.items.length === 0 && (
              <p className="text-red-400 text-center text-sm mt-2 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 mr-1" /> Votre panier est vide.
              </p>
            )}
          </div>
        </>
      )}
    </aside>
  );
};

export default ShoppingCartSidebar;