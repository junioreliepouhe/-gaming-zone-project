// src/app/services/page.tsx
'use client'; // Important pour utiliser les hooks React comme useState

import React, { useState, useMemo } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServicesHero from '@/components/services/ServicesHero';
import ServiceFilters from '@/components/services/ServiceFilters';
import ServiceCard from '@/components/services/ServiceCard';
import ServicesSectionFooter from '@/components/services/ServicesSectionFooter'; // Import corrigé
import LoginRequiredModal from '@/components/modals/LoginRequiredModal'; // Import corrigé
import { DUMMY_SERVICES } from '@/data/dummyServices';
import { ServiceData } from '@/types'; // Assurez-vous d'importer le type ServiceData

// Importe les types de ServiceFilters pour une cohérence
import type { ServiceType, SortOption } from '@/components/services/ServiceFilters';


export default function ServicesPage() {
  // --- États pour le filtrage et le tri ---
  // Utilise les types importés de ServiceFilters
  const [filterType, setFilterType] = useState<ServiceType>('Tous');
  const [sortBy, setSortBy] = useState<SortOption>('Note clients');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // --- États pour les interactions utilisateur ---
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Simule l'état de connexion de l'utilisateur

  // Pour l'avertissement ESLint "setIsLoggedIn' is assigned a value but never used."
  // On peut ajouter une fonction de toggle pour simuler la connexion/déconnexion.
  const toggleLoginStatus = () => {
    setIsLoggedIn(prev => !prev);
    console.log(`Statut de connexion basculé : ${!isLoggedIn ? 'Connecté' : 'Déconnecté'}`);
  };


  // --- Logique de filtrage et de tri (préparée pour le backend) ---
  const filteredAndSortedServices = useMemo(() => {
    let currentServices: ServiceData[] = DUMMY_SERVICES;

    // 1. Filtrage par type
    if (filterType !== 'Tous') {
      currentServices = currentServices.filter(service => service.type === filterType);
    }

    // 2. Filtrage par terme de recherche
    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      currentServices = currentServices.filter(
        service =>
          service.name.toLowerCase().includes(lowerCaseSearchTerm) ||
          (service.description && service.description.toLowerCase().includes(lowerCaseSearchTerm)) || // Vérification ajoutée
          service.gamesInstalled.some(category =>
            category.games.some(game => game.toLowerCase().includes(lowerCaseSearchTerm))
          )
      );
    }

    // 3. Tri
    currentServices.sort((a, b) => {
      switch (sortBy) {
        case 'Prix croissant':
          return (a.hourlyPackages[0]?.price || 0) - (b.hourlyPackages[0]?.price || 0);
        case 'Prix décroissant':
          return (b.hourlyPackages[0]?.price || 0) - (a.hourlyPackages[0]?.price || 0);
        case 'Popularité':
          return b.reviewCount - a.reviewCount;
        case 'Disponibilité':
          return b.availableStations - a.availableStations;
        case 'Note clients':
        default:
          return b.popularityRating - a.popularityRating;
      }
    });

    return currentServices;
  }, [filterType, sortBy, searchTerm]);

  // --- Gestion du nombre de services par catégorie pour les filtres ---
  const serviceCounts = useMemo(() => {
    const counts: { [key: string]: number } = { 'Tous': DUMMY_SERVICES.length };
    DUMMY_SERVICES.forEach(service => {
      counts[service.type] = (counts[service.type] || 0) + 1;
    });
    return counts;
  }, []);

  // Fonction passée aux ServiceCard pour gérer l'action "Réserver"
  const handleReserveClick = (serviceId: string) => {
    if (isLoggedIn) {
      console.log(`Utilisateur connecté, redirige vers la réservation pour le service ${serviceId}`);
      // Ici, on redirigerait vers la page de réservation avec l'ID du service
      // router.push(`/booking/new?serviceId=${serviceId}`);
    } else {
      setIsLoginModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Header />

      <main className="flex-grow">
        <ServicesHero />

        {/* Bouton de test pour simuler la connexion/déconnexion */}
        <div className="container mx-auto px-4 py-4 text-center">
          <button
            onClick={toggleLoginStatus}
            className={`px-6 py-2 rounded-full font-bold transition-colors ${
              isLoggedIn ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
            } text-white`}
          >
            {isLoggedIn ? 'Déconnexion (simulée)' : 'Connexion (simulée)'}
          </button>
          <span className="ml-4 text-gray-400">Statut: {isLoggedIn ? 'Connecté' : 'Déconnecté'}</span>
        </div>


        <ServiceFilters
          currentFilter={filterType}
          onFilterChange={setFilterType}
          currentSort={sortBy}
          onSortChange={setSortBy}
          currentSearchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          serviceCounts={serviceCounts}
        />

        <section className="container mx-auto px-4 py-12">
          {filteredAndSortedServices.length === 0 ? (
            <p className="text-center text-gray-400 text-xl mt-10">
              Aucun service ne correspond à votre recherche ou à vos filtres.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-12">
              {filteredAndSortedServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onReserveClick={handleReserveClick}
                  isLoggedIn={isLoggedIn}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <ServicesSectionFooter serviceCounts={serviceCounts} />

      <Footer />

      <LoginRequiredModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
}