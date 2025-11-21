// src/components/restaurant/RestaurantFilters.tsx
'use client';

import React from 'react';
// Icônes de tri (SortAsc, SortDesc, Heart, Clock) retirées car non utilisées.
import { Search, ChevronDown, Check, Utensils, Pizza, Sandwich, Coffee, IceCream, Popcorn, Gift, Filter, DollarSign } from 'lucide-react';
import { ProductCategory, FoodFilter, FoodSortOption } from '@/types/restaurant';
import { RESTAURANT_FILTERS, RESTAURANT_SORT_OPTIONS, DUMMY_MENU_ITEMS, DUMMY_COMBOS } from '@/data/dummyRestaurantData'; // Import des données fictives

interface RestaurantFiltersProps {
  activeCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
  activeFilters: FoodFilter[];
  onFilterToggle: (filter: FoodFilter) => void;
  currentSort: FoodSortOption;
  onSortChange: (option: FoodSortOption) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const RestaurantFilters: React.FC<RestaurantFiltersProps> = ({
  activeCategory,
  onCategoryChange,
  activeFilters,
  onFilterToggle,
  currentSort,
  onSortChange,
  searchTerm,
  onSearchChange,
}) => {
  // Définition des catégories disponibles (Correction du type: React.ReactElement, Icône: Sandwich)
  const categories: { type: ProductCategory; label: string; icon: React.ReactElement }[] = [
    { type: 'Pizzas', label: 'Pizzas', icon: <Pizza className="w-5 h-5" /> },
    { type: 'Burgers', label: 'Burgers', icon: <Sandwich className="w-5 h-5" /> }, // Icône corrigée
    { type: 'Boissons', label: 'Boissons', icon: <Coffee className="w-5 h-5" /> },
    { type: 'Snacks', label: 'Snacks', icon: <Popcorn className="w-5 h-5" /> },
    { type: 'Desserts', label: 'Desserts', icon: <IceCream className="w-5 h-5" /> },
    { type: 'Combos', label: 'Combos', icon: <Gift className="w-5 h-5" /> },
  ];

  // Calculer le nombre d'éléments par catégorie pour affichage
  const getCategoryCount = (category: ProductCategory) => {
    if (category === 'Combos') {
      return DUMMY_COMBOS.filter(combo => combo.isActive).length;
    }
    return DUMMY_MENU_ITEMS.filter(item => item.category === category && item.isActive).length;
  };

  return (
    <div className="bg-gray-900 p-6 md:p-8 rounded-lg shadow-xl border border-gray-800 mb-12 sticky top-[72px] md:top-[96px] z-30">
      {/* Catégories */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-200 mb-4 flex items-center">
          <Utensils className="w-6 h-6 mr-3 text-yellow-400" /> Catégories :
        </h3>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.type}
              className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                ${activeCategory === cat.type
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-black shadow-lg'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                }`}
              onClick={() => onCategoryChange(cat.type)}
            >
              {cat.icon && <span className="mr-2">{cat.icon}</span>}
              {cat.label} <span className="ml-2 text-gray-400 text-xs">({getCategoryCount(cat.type)})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filtres, Tri et Recherche */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Filtres Spéciaux */}
        <div>
          <h3 className="text-xl font-semibold text-gray-200 mb-2 flex items-center">
            <Filter className="w-6 h-6 mr-3 text-yellow-400" /> Filtres :
          </h3>
          <div className="flex flex-wrap gap-3">
            {RESTAURANT_FILTERS.map((filter) => (
              <button
                key={filter}
                className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${activeFilters.includes(filter)
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                  }`}
                onClick={() => onFilterToggle(filter)}
              >
                {activeFilters.includes(filter) && <Check className="w-4 h-4 mr-2" />}
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Trier par */}
        <div className="relative">
          <h3 className="text-xl font-semibold text-gray-200 mb-2 flex items-center">
            <DollarSign className="w-6 h-6 mr-3 text-yellow-400" /> Trier par :
          </h3>
          <div className="relative">
            <select
              className="block appearance-none w-full bg-gray-700 border border-gray-600 text-white py-3 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-gray-600 focus:border-yellow-400 transition-colors"
              value={currentSort}
              onChange={(e) => onSortChange(e.target.value as FoodSortOption)}
            >
              {RESTAURANT_SORT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
              <ChevronDown className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Rechercher un plat */}
        <div>
          <h3 className="text-xl font-semibold text-gray-200 mb-2 flex items-center">
            <Search className="w-6 h-6 mr-3 text-yellow-400" /> Rechercher un plat :
          </h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Ex: Pizza Fortnite, Burger..."
              className="w-full bg-gray-700 border border-gray-600 text-white py-3 px-4 pr-10 rounded-lg focus:outline-none focus:bg-gray-600 focus:border-yellow-400 transition-colors"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantFilters;