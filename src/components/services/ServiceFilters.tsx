// src/components/services/ServiceFilters.tsx
'use client';

import React from 'react';
import { Search, ChevronDown, Check } from 'lucide-react';

export type ServiceType = 'Tous' | 'PC Gaming' | 'PlayStation' | 'Xbox' | 'VR' | 'Arcade' | 'Restaurant';
export type SortOption = 'Prix croissant' | 'Prix décroissant' | 'Popularité' | 'Disponibilité' | 'Note clients';

interface ServiceFiltersProps {
  currentFilter: ServiceType;
  onFilterChange: (type: ServiceType) => void;
  currentSort: SortOption;
  onSortChange: (option: SortOption) => void;
  currentSearchTerm: string;
  onSearchChange: (term: string) => void;
  serviceCounts: { [key: string]: number }; // Toujours attendre un objet
}

const ServiceFilters: React.FC<ServiceFiltersProps> = ({
  currentFilter,
  onFilterChange,
  currentSort,
  onSortChange,
  currentSearchTerm,
  onSearchChange,
  serviceCounts, // Assurez-vous que serviceCounts n'est jamais undefined ici
}) => {
  const categories: { type: ServiceType; label: string }[] = [
    { type: 'Tous', label: 'Tous' },
    { type: 'PC Gaming', label: 'PC Gaming' },
    { type: 'PlayStation', label: 'PlayStation' },
    { type: 'Xbox', label: 'Xbox' },
    { type: 'VR', label: 'VR' },
    { type: 'Arcade', label: 'Arcade' },
    // { type: 'Restaurant', label: 'Restaurant' }
  ];

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'Prix croissant', label: 'Prix croissant' },
    { value: 'Prix décroissant', label: 'Prix décroissant' },
    { value: 'Popularité', label: 'Popularité' },
    { value: 'Disponibilité', label: 'Disponibilité' },
    { value: 'Note clients', label: 'Note clients' },
  ];

  return (
    <section className="bg-gray-900 py-8 md:py-12 border-b border-gray-800 shadow-lg sticky top-[72px] md:top-[96px] z-30">
      <div className="container mx-auto px-4">
        {/* Section Filtres par type */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-200 mb-4 flex items-center">
            <Search className="w-5 h-5 mr-2 text-yellow-400" /> FILTRER PAR TYPE :
          </h3>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.type}
                className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${currentFilter === cat.type
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                  }`}
                onClick={() => onFilterChange(cat.type)}
              >
                {currentFilter === cat.type && <Check className="w-4 h-4 mr-2" />}
                {cat.label}
                {/* Vérification ajoutée ici pour serviceCounts au cas où */}
                <span className="ml-2 text-gray-400 text-xs">({(serviceCounts && serviceCounts[cat.type]) || 0})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Section Trier par et Recherche */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mt-8">
          {/* Trier par */}
          <div className="w-full md:w-1/2 lg:w-1/3 relative">
            <h3 className="text-xl font-semibold text-gray-200 mb-2 flex items-center">
              <ChevronDown className="w-5 h-5 mr-2 text-yellow-400" /> TRIER PAR :
            </h3>
            <div className="relative">
              <select
                className="block appearance-none w-full bg-gray-700 border border-gray-600 text-white py-3 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-gray-600 focus:border-yellow-400 transition-colors"
                value={currentSort}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                <ChevronDown className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Recherche */}
          <div className="w-full md:w-1/2 lg:w-1/3">
            <h3 className="text-xl font-semibold text-gray-200 mb-2 flex items-center">
              <Search className="w-5 h-5 mr-2 text-yellow-400" /> RECHERCHER :
            </h3>
            <div className="relative">
              <input
                type="text"
                placeholder="Ex: FIFA 24, RTX 4080, PS5..."
                className="w-full bg-gray-700 border border-gray-600 text-white py-3 px-4 pr-10 rounded-lg focus:outline-none focus:bg-gray-600 focus:border-yellow-400 transition-colors"
                value={currentSearchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Search className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceFilters;