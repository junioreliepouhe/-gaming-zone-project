// src/data/dummyServices.ts
import { ServiceData } from '@/types';

// Pour les icônes PS et Xbox
// Tu devras télécharger des icônes pour PlayStation et Xbox (par exemple, des versions SVG ou PNG)
// et les placer dans `public/icons/`
// Par exemple : public/icons/playstation-icon.png et public/icons/xbox-icon.png

export const DUMMY_SERVICES: ServiceData[] = [
  {
    id: 'pc-gaming-1',
    name: 'PC Gaming Premium - Station #1',
    type: 'PC Gaming',
    photos: [
      '/images/services/pc-gaming-1-1.jpg',
      '/images/services/pc-gaming-1-2.jpg',
      '/images/services/pc-gaming-1-3.jpg',
      '/images/services/pc-gaming-1-4.jpg',
      '/images/services/pc-gaming-1-5.jpg',
    ],
    description: "La station ultime pour les gamers exigeants, conçue pour les performances AAA et l'e-sport.",
    popularityRating: 4.9,
    reviewCount: 187,
    basePricePerHour: 1500,
    hourlyPackages: [
      { hours: 1, price: 1500 },
      { hours: 2, price: 2800, savings: 200 },
      { hours: 3, price: 4000, savings: 500 },
      { hours: 4, price: 5000, savings: 1000 },
    ],
    availabilityStatus: 'available',
    availableStations: 12,
    nextAvailability: ["Aujourd'hui : toute la journée", "Demain : dès 10h00"],
    specifications: [
      { name: 'Processeur', details: ['Intel Core i7-13700K', '16 cœurs, 5.4 GHz'] },
      { name: 'Carte graphique', details: ['NVIDIA RTX 4080 16GB', 'Ray Tracing, DLSS 3.0'] },
      { name: 'Mémoire RAM', details: ['32GB DDR5 5600MHz'] },
      { name: 'Stockage', details: ['SSD NVMe 1TB', 'Lecture: 7000 MB/s'] },
      { name: 'Écran', details: ['27 pouces 2K (1440p)', '240 Hz, 1ms, G-Sync', 'IPS, HDR10'] },
      { name: 'Périphériques', details: ['Clavier Razer BlackWidow V3 RGB', 'Souris Logitech G502 X (25K DPI)', 'Casque HyperX Cloud Alpha Wireless', 'Tapis XXL RGB', 'Chaise gaming DXRacer'] },
    ],
    gamesInstalled: [
      { category: 'SPORTS', games: ['FIFA 24', 'FC 24', 'NBA 2K24', 'F1 23', 'UFC 5'] },
      { category: 'FPS / ACTION', games: ['Call of Duty: MW3', 'Valorant', 'Counter-Strike 2', 'Overwatch 2', 'Apex Legends', 'Rainbow Six Siege', 'Fortnite', 'PUBG', 'Warzone 2.0', 'Destiny 2', 'The Finals', 'XDefiant'] },
      { category: 'AVENTURE / RPG', games: ['Elden Ring', 'Cyberpunk 2077', "Baldur's Gate 3", 'The Witcher 3', 'GTA V', 'Red Dead Redemption 2', 'Hogwarts Legacy', 'Starfield', 'Diablo IV', 'Final Fantasy XIV'] },
      { category: 'MOBA / STRATÉGIE', games: ['League of Legends', 'Dota 2', 'Starcraft II', 'Age of Empires IV', 'Total War', 'Command & Conquer'] },
      { category: 'COURSES', games: ['Forza Horizon 5', 'Gran Turismo 7', 'F1 23', 'Need for Speed Unbound'] },
      { category: 'CRÉATIF / SIMULATION', games: ['Minecraft', 'The Sims 4', 'Cities Skylines II', 'Planet Coaster', 'Farming Simulator 23', 'Microsoft Flight Simulator', 'Euro Truck', 'Satisfactory'] },
    ],
    totalGames: 45,
    additionalInfo: [
      'Windows 11 Pro',
      'Connexion Fibre 1 Gbps',
      'Système de refroidissement liquid cooling',
      'RGB personnalisable',
      'Prise casque + USB en façade',
      'Support technique disponible',
      'Sauvegarde cloud automatique des parties',
    ],
    usageStatistics: {
      occupationRate: 78,
      avgSessionTime: '2h 15min',
      mostPlayedGame: 'FIFA 24 (34%)',
      recommendedFor: ['E-sport', 'Streaming', 'AAA'],
    },
    clientReviews: [
      { author: 'Jean Dupont', comment: "Setup incroyable ! RTX 4080 fait tourner tout en ultra à 240 FPS. Meilleure salle de Yaoundé !", rating: 5, timeAgo: 'Il y a 2 jours' },
      { author: 'Marie Claire', comment: "Personnel super sympa, équipement au top. J'ai passé 4h sur Cyberpunk 2077 en Ray Tracing", rating: 5, timeAgo: 'Il y a 5 jours' },
    ],
  },
  {
    id: 'playstation-5-1',
    name: 'PlayStation 5 - Station #1',
    type: 'PlayStation',
    photos: [
      '/images/services/ps5-1-1.jpg',
      '/images/services/ps5-1-2.jpg',
      '/images/services/ps5-1-3.jpg',
    ],
    description: "Vivez l'expérience ultime de la nouvelle génération sur nos consoles PS5 avec les dernières exclusivités.",
    popularityRating: 4.7,
    reviewCount: 95,
    basePricePerHour: 1200,
    hourlyPackages: [
      { hours: 1, price: 1200 },
      { hours: 2, price: 2200, savings: 200 },
    ],
    availabilityStatus: 'limited',
    availableStations: 3,
    nextAvailability: ["Aujourd'hui : 14h00 - 16h00", "Demain : dès 11h00"],
    specifications: [
      { name: 'Console', details: ['PlayStation 5 (Version disque)'] },
      { name: 'Écran', details: ['TV 4K HDR 55 pouces', '120 Hz, 4K@120Hz'] },
      { name: 'Manettes', details: ['2 manettes DualSense', 'Options personnalisables'] },
      { name: 'Casque', details: ['Casque Pulse 3D Wireless'] },
    ],
    gamesInstalled: [
      { category: 'EXCLUSIVITÉS PS5', games: ['Spider-Man 2', 'God of War Ragnarok', 'Horizon Forbidden West', 'Demon\'s Souls Remake'] },
      { category: 'SPORTS', games: ['FIFA 24', 'NBA 2K24', 'F1 23'] },
      { category: 'ACTION / AVENTURE', games: ['Assassin\'s Creed Mirage', 'Cyberpunk 2077', 'GTA V', 'Red Dead Redemption 2'] },
    ],
    totalGames: 28,
    additionalInfo: [
      'Fauteuils confortables',
      'Grand écran pour une immersion totale',
      'Accès aux jeux PS Plus Extra',
    ],
    usageStatistics: {
      occupationRate: 65,
      avgSessionTime: '1h 45min',
      mostPlayedGame: 'Spider-Man 2',
      recommendedFor: ['Amis', 'Exclusivités console'],
    },
    clientReviews: [
      { author: 'Marc D.', comment: "La PS5 est au top, l'écran est géant c'est super pour les jeux solo ou à deux.", rating: 5, timeAgo: 'Il y a 3 jours' },
      { author: 'Sophia K.', comment: "J'adore les exclusivités, mais parfois il y a un peu d'attente pour une place.", rating: 4, timeAgo: 'Il y a 1 semaine' },
    ],
  },
  {
    id: 'vr-zone-1',
    name: 'Zone Réalité Virtuelle - VR #1',
    type: 'VR',
    photos: [
      '/images/services/vr-1-1.jpg',
      '/images/services/vr-1-2.jpg',
      '/images/services/vr-1-3.jpg',
    ],
    description: "Explorez des mondes inoubliables avec nos casques VR de dernière génération et un espace dédié.",
    popularityRating: 4.8,
    reviewCount: 72,
    basePricePerHour: 2000,
    hourlyPackages: [
      { hours: 1, price: 2000 },
      { hours: 2, price: 3800, savings: 200 },
    ],
    availabilityStatus: 'full',
    availableStations: 0,
    nextAvailability: ["Demain : dès 10h00"],
    specifications: [
      { name: 'Casque VR', details: ['HTC Vive Pro 2', 'Résolution 5K, champ de vision 120°'] },
      { name: 'Espace de jeu', details: ['Zone dédiée de 3m x 3m', 'Capteurs de mouvement SteamVR 2.0'] },
      { name: 'PC', details: ['Intel Core i9-12900K', 'NVIDIA RTX 3080'] },
    ],
    gamesInstalled: [
      { category: 'AVENTURE VR', games: ['Half-Life: Alyx', 'Beat Saber', 'Superhot VR'] },
      { category: 'SIMULATION VR', games: ['Microsoft Flight Simulator VR', 'Project CARS 3 VR'] },
    ],
    totalGames: 15,
    additionalInfo: [
      'Instruction et assistance par notre personnel',
      'Hygiène des casques garantie',
      'Expériences multi-joueurs disponibles',
    ],
    clientReviews: [
      { author: 'Chloé T.', comment: "C'était ma première expérience VR et j'ai adoré ! Super immersion.", rating: 5, timeAgo: 'Il y a 4 jours' },
      { author: 'Maxime L.', comment: "Un peu cher mais ça vaut le coup. L'espace est grand et on est bien conseillé.", rating: 4, timeAgo: 'Il y a 1 semaine' },
    ],
  },
];