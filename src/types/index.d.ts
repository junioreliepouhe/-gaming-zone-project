// src/types/index.d.ts (ou index.ts)

// Définit le type pour une spécification (ex: Processeur, Carte graphique)
export interface Specification {
  name: string;
  details: string[]; // Liste des détails (ex: "Intel Core i7-13700K", "16 cœurs, 5.4 GHz")
}

// Définit le type pour un jeu, groupé par catégorie
export interface GameCategory {
  category: string; // Ex: "SPORTS", "FPS / ACTION"
  games: string[]; // Ex: "FIFA 24", "Call of Duty: MW3"
}

// Définit le type pour un service (PC, PS5, VR, etc.)
export interface ServiceData {
  id: string; // ID unique du service (Firestore utilisera ça)
  name: string; // Ex: "PC Gaming Premium - Station #1"
  type: 'PC Gaming' | 'Consoles' | 'VR' | 'Arcade' | 'Restaurant' | 'Xbox' | 'PlayStation'; // Type de service
  photos: string[]; // URLs des photos (pour le carrousel)
  description?: string; // Brève description
  popularityRating: number; // Note de popularité (ex: 4.9)
  reviewCount: number; // Nombre d'avis clients
  basePricePerHour: number; // Prix pour 1 heure
  hourlyPackages: { // Forfaits horaires
    hours: number;
    price: number;
    savings?: number; // Économie si applicable
  }[];
  availabilityStatus: 'available' | 'limited' | 'full' | 'maintenance'; // Statut de disponibilité
  availableStations: number; // Nombre de stations disponibles
  nextAvailability?: string[]; // Prochaines disponibilités (ex: ["Aujourd'hui : toute la journée", "Demain : dès 10h00"])
  specifications: Specification[]; // Liste des spécifications techniques
  gamesInstalled: GameCategory[]; // Liste des jeux, groupés par catégorie
  totalGames: number; // Nombre total de jeux
  additionalInfo: string[]; // Informations complémentaires (ex: "Windows 11 Pro", "Fibre 1 Gbps")
  usageStatistics?: { // Statistiques d'utilisation (optionnel)
    occupationRate?: number; // Taux d'occupation
    avgSessionTime?: string; // Temps moyen de session
    mostPlayedGame?: string; // Jeu le plus joué
    recommendedFor?: string[]; // Recommandé pour
  };
  clientReviews?: { // Derniers avis clients (optionnel)
    author: string;
    comment: string;
    rating: number;
    timeAgo: string; // Ex: "Il y a 2 jours"
  }[];
}