// src/app/restaurant/page.tsx
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import RestaurantFilters from '@/components/restaurant/RestaurantFilters';
import MenuItemCard from '@/components/restaurant/MenuItemCard';
import ComboCard from '@/components/restaurant/ComboCard';
import ShoppingCartSidebar from '@/components/restaurant/ShoppingCartSidebar';
import LoginRequiredModal from '@/components/modals/LoginRequiredModal'; 

import { DUMMY_MENU_ITEMS, DUMMY_COMBOS } from '@/data/dummyRestaurantData';
import { MenuItem, Combo, ProductCategory, FoodFilter, FoodSortOption, CartItem, ShoppingCart } from '@/types/restaurant';
import { ShoppingCart as ShoppingCartIcon, X } from 'lucide-react';

export default function RestaurantPage() {
  // ... (autres états inchangés) ...
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Pizzas');
  const [activeFilters, setActiveFilters] = useState<FoodFilter[]>([]);
  const [currentSort, setCurrentSort] = useState<FoodSortOption>('Populaire');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const [cart, setCart] = useState<ShoppingCart>({ items: [], subtotal: 0, deliveryFee: 0, total: 0 });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false); // État pour contrôler la sidebar

  // Fonction pour basculer l'état du panier, à passer au Header
  const handleToggleCart = () => {
    setIsCartOpen(prev => !prev);
  };

  // Calculer le nombre total d'articles dans le panier
  const totalCartItems = useMemo(() => {
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart.items]);

  // ... (autres useEffect et logiques du panier inchangés) ...
  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    if (isCartOpen && isMobile) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  const addToCart = (item: MenuItem | Combo, quantity: number) => {
    const itemId = item.id;
    const itemName = item.name;
    const itemPrice = 'price' in item ? item.price : item.comboPrice;

    setCart(prevCart => {
      const existingItemIndex = prevCart.items.findIndex(cartItem => cartItem.id === itemId);
      let updatedItems: CartItem[];

      if (existingItemIndex > -1) {
        updatedItems = prevCart.items.map((cartItem, index) =>
          index === existingItemIndex
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        );
      } else {
        updatedItems = [...prevCart.items, { id: itemId, name: itemName, price: itemPrice, quantity, imageUrl: 'imageUrl' in item ? item.imageUrl : undefined }];
      }

      updatedItems = updatedItems.filter(cartItem => cartItem.quantity > 0);

      const newSubtotal = updatedItems.reduce((sum, cartItem) => sum + (cartItem.price * cartItem.quantity), 0);
      const newDeliveryFee = 0;
      const newTotal = newSubtotal + newDeliveryFee;

      if (window.innerWidth < 768) {
        setIsCartOpen(true);
      }

      return {
        items: updatedItems,
        subtotal: newSubtotal,
        deliveryFee: newDeliveryFee,
        total: newTotal,
      };
    });
  };

  const updateCartItemQuantity = (itemId: string, newQuantity: number) => {
    setCart(prevCart => {
      let updatedItems: CartItem[] = prevCart.items.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      );

      updatedItems = updatedItems.filter(item => item.quantity > 0);

      const newSubtotal = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const newDeliveryFee = 0;
      const newTotal = newSubtotal + newDeliveryFee;

      return {
        items: updatedItems,
        subtotal: newSubtotal,
        deliveryFee: newDeliveryFee,
        total: newTotal,
      };
    });
  };

  const removeCartItem = (itemId: string) => {
    setCart(prevCart => {
      const updatedItems = prevCart.items.filter(item => item.id !== itemId);
      const newSubtotal = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const newDeliveryFee = 0;
      const newTotal = newSubtotal + newDeliveryFee;

      return {
        items: updatedItems,
        subtotal: newSubtotal,
        deliveryFee: newDeliveryFee,
        total: newTotal,
      };
    });
  };

  const handleCheckout = () => {
    if (isLoggedIn) {
      console.log('Procédure de paiement...');
      alert('Commande validée ! (Simulation)');
      setIsCartOpen(false);
    } else {
      setIsLoginModalOpen(true);
    }
  };

  const handleToggleLoginStatus = () => {
    setIsLoggedIn(prev => !prev);
    console.log(`Statut de connexion basculé : ${!isLoggedIn ? 'Connecté' : 'Déconnecté'}`);
  };

  const filteredAndSortedItems = useMemo(() => {
    let currentItems: (MenuItem | Combo)[] = [];

    const menuItemsForCategory = DUMMY_MENU_ITEMS.filter(item => item.category === activeCategory && item.isActive);
    currentItems = [...menuItemsForCategory];

    if (activeCategory === 'Combos') {
      const activeCombos = DUMMY_COMBOS.filter(combo => combo.isActive);
      currentItems = [...currentItems, ...activeCombos];
    }

    if (activeFilters.length > 0) {
      currentItems = currentItems.filter(item => {
        if ('category' in item && item.category !== 'Combos') {
          return activeFilters.every(filter => {
            if (filter === 'Végétarien') return item.isVegetarian;
            if (filter === 'Sans gluten') return item.isGlutenFree;
            if (filter === 'Halal') return item.isHalal;
            return true;
          });
        }
        return true;
      });
    }

    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      currentItems = currentItems.filter(item =>
        item.name.toLowerCase().includes(lowerCaseSearchTerm) ||
        item.description.toLowerCase().includes(lowerCaseSearchTerm)
      );
    }

    currentItems.sort((a, b) => {
      const priceA = 'price' in a ? a.price : a.comboPrice;
      const priceB = 'price' in b ? b.price : b.comboPrice;

      switch (currentSort) {
        case 'Prix croissant':
          return priceA - priceB;
        case 'Prix décroissant':
          return priceB - priceA;
        case 'Populaire':
          const popularityA = 'reviewCount' in a ? a.reviewCount : (a as Combo).isPopular ? 1000 : 0;
          const popularityB = 'reviewCount' in b ? b.reviewCount : (b as Combo).isPopular ? 1000 : 0;
          return popularityB - popularityA;
        case 'Nouveau':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return currentItems;
  }, [activeCategory, activeFilters, currentSort, searchTerm]);


  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col relative">
      <Header
        isLoggedIn={isLoggedIn}
        onToggleLoginStatus={handleToggleLoginStatus}
        onToggleCart={handleToggleCart} // Nouvelle prop passée au Header
        cartItemCount={totalCartItems} // Nouvelle prop pour afficher le nombre d'articles
      />

      <div className="flex flex-grow overflow-hidden">
        <main className="flex-grow"> {/* Plus de marge conditionnelle ici */}
          <section className="container mx-auto px-4 py-8 md:py-12">
            <div className="text-center mb-10">
              <h1 className="text-5xl font-extrabold text-yellow-400 mb-4">🍕 MENU GAMING CAFÉ</h1>
              <p className="text-xl text-gray-300">Commandez et recevez directement à votre poste !</p>
            </div>

            <RestaurantFilters
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              activeFilters={activeFilters}
              onFilterToggle={(filter: FoodFilter) => {
                setActiveFilters(prev =>
                  prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
                );
              }}
              currentSort={currentSort}
              onSortChange={setCurrentSort}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {filteredAndSortedItems.length === 0 ? (
                <p className="col-span-full text-center text-gray-400 text-xl">
                  Aucun plat ou combo ne correspond à votre sélection.
                </p>
              ) : (
                filteredAndSortedItems.map(item =>
                  'category' in item && item.category !== 'Combos' ? (
                    <MenuItemCard
                      key={item.id}
                      item={item as MenuItem}
                      onAddToCart={(quantity) => addToCart(item as MenuItem, quantity)}
                      isLoggedIn={isLoggedIn}
                    />
                  ) : (
                    <ComboCard
                      key={item.id}
                      combo={item as Combo}
                      onAddToCart={(quantity) => addToCart(item as Combo, quantity)}
                      isLoggedIn={isLoggedIn}
                    />
                  )
                )
              )}
            </div>
          </section>

          {/* Bouton flottant pour ouvrir/fermer le panier sur mobile (reste ici) */}
          {totalCartItems > 0 && ( // Affiche le bouton uniquement s'il y a des articles dans le panier
            <button
              onClick={() => setIsCartOpen(prev => !prev)}
              className="fixed bottom-4 right-4 md:hidden bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-4 rounded-full shadow-lg z-50 flex items-center justify-center transition-transform duration-300 hover:scale-105"
              aria-label={isCartOpen ? "Fermer le panier" : "Ouvrir le panier"}
            >
              {isCartOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <>
                  <ShoppingCartIcon className="w-6 h-6" />
                  <span className="ml-2 text-lg font-bold">{totalCartItems}</span>
                </>
              )}
            </button>
          )}
        </main>

        <ShoppingCartSidebar
          cart={cart}
          onUpdateQuantity={updateCartItemQuantity}
          onRemoveItem={removeCartItem}
          onCheckout={handleCheckout}
          isLoggedIn={isLoggedIn}
          isCartOpen={isCartOpen}
          onCloseCart={() => setIsCartOpen(false)}
        />
      </div>

      <Footer />

      <LoginRequiredModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
}