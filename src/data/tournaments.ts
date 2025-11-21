// src/data/tournaments.ts

import { Tournament } from '@/types/tournament';

// Helper pour créer des dates relatives (utile pour les statuts "upcoming", "live", "finished")
const createDate = (daysOffset: number, hoursOffset: number = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  date.setHours(date.getHours() + hoursOffset);
  date.setMinutes(0);
  date.setSeconds(0);
  return date.toISOString();
};

export const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id: 'trn-001',
    title: 'FIFA 24 CHAMPIONSHIP - ÉDITION MARS',
    slug: 'fifa-24-championship-mars',
    game: {
      id: 'fifa24',
      name: 'EA Sports FC 24', // Renommé de FIFA 24 à EA Sports FC 24 pour la précision
      platform: 'PS5',
      icon: '/icons/games/eafc24.png',
    },
    imageUrl: '/images/tournaments/eafc24-poster.jpg',
    description: "Affrontez les meilleurs joueurs de FIFA 24 à Yaoundé ! Préparez vos tactiques et visez le titre de champion.",
    status: 'upcoming',
    startDate: createDate(5, 14), // Dans 5 jours, à 14h
    endDate: createDate(5, 20),   // Fin le même jour à 20h
    location: 'onsite',
    address: 'Gaming.Zone, Rue 123, Yaoundé',
    prizePool: {
      total: 50000,
      prizes: [
        { rank: '1st', amount: 30000, description: 'Gains en cash' },
        { rank: '2nd', amount: 15000, description: 'Gains en cash' },
        { rank: '3rd', amount: 5000, description: 'Gains en cash' },
      ],
    },
    participants: {
      current: 12,
      max: 16,
      type: 'player',
    },
    registrationFee: 5000,
    registrationDeadline: createDate(4, 23), // La veille du tournoi à 23h
    format: {
      mode: '1 vs 1',
      structure: 'Élimination directe', // <-- CORRIGÉ ICI
      matchDuration: 'Matchs en 2x6 minutes',
      rounds: 'Demi-finales + Finale',
    },
    rules: [
      { id: 'rule-001', description: 'Fair-play obligatoire.' },
      { id: 'rule-002', description: 'Équipes FIFA officielles autorisées.' },
      { id: 'rule-003', description: 'Difficulté : Légendaire.' },
      { id: 'rule-004', description: 'Arbitrage sur place par le staff Gaming.Zone.' },
    ],
    requiredLevel: 'Intermédiaire',
    organizer: 'Gaming.Zone',
    contactEmail: 'tournois@gaming.zone',
    category: 'FIFA',
  },
  {
    id: 'trn-002',
    title: 'CALL OF DUTY WARZONE - BATTLE ROYALE',
    slug: 'call-of-duty-warzone-battle-royale',
    game: {
      id: 'cod-warzone',
      name: 'Call of Duty: Warzone',
      platform: 'PC',
      icon: '/icons/games/cod-warzone.png',
    },
    imageUrl: '/images/tournaments/cod-warzone-poster.jpg',
    description: "Le Battle Royale ultime ! Formez votre escouade et dominez la carte de Warzone. Stratégie et réflexes seront vos meilleurs alliés.",
    status: 'upcoming',
    startDate: createDate(7, 18), // Dans 7 jours, à 18h
    endDate: createDate(7, 23),
    location: 'onsite',
    address: 'Gaming.Zone, Rue 123, Yaoundé',
    prizePool: {
      total: 80000,
      prizes: [
        { rank: '1st', amount: 50000, description: 'Gains en cash' },
        { rank: '2nd', amount: 20000, description: 'Gains en cash' },
        { rank: '3rd', amount: 10000, description: 'Gains en cash' },
      ],
    },
    participants: {
      current: 8,
      max: 12,
      type: 'team',
      teamSize: 4,
    },
    registrationFee: 20000, // Par équipe
    registrationDeadline: createDate(6, 23),
    format: {
      mode: 'Squads (4 joueurs)',
      structure: 'Élimination directe', // <-- CORRIGÉ ICI
      matchDuration: '3 manches',
      rounds: 'Rounds de qualification + Finales',
    },
    rules: [
      { id: 'rule-005', description: 'Communication d\'équipe obligatoire.' },
      { id: 'rule-006', description: 'Tous les opérateurs et armes sont autorisés.' },
      { id: 'rule-007', description: 'Déconnexion = défaite de la manche.' },
    ],
    requiredLevel: 'Intermédiaire',
    organizer: 'Gaming.Zone',
    contactEmail: 'tournois@gaming.zone',
    category: 'COD',
  },
  {
    id: 'trn-003',
    title: 'STREET FIGHTER 6 - CHALLENGE',
    slug: 'street-fighter-6-challenge',
    game: {
      id: 'sf6',
      name: 'Street Fighter 6',
      platform: 'PS5',
      icon: '/icons/games/sf6.png',
    },
    imageUrl: '/images/tournaments/sf6-poster.jpg',
    description: "Montrez vos compétences de combat ! Qui sera le roi du ring ? Un tournoi intense pour les fans de jeux de combat.",
    status: 'upcoming',
    startDate: createDate(10, 16), // Dans 10 jours, à 16h
    endDate: createDate(10, 21),
    location: 'onsite',
    address: 'Gaming.Zone, Rue 123, Yaoundé',
    prizePool: {
      total: 30000,
      prizes: [
        { rank: '1st', amount: 20000, description: 'Gains en cash' },
        { rank: '2nd', amount: 10000, description: 'Gains en cash' },
      ],
    },
    participants: {
      current: 8,
      max: 32,
      type: 'player',
    },
    registrationFee: 3000,
    registrationDeadline: createDate(9, 23),
    format: {
      mode: '1 vs 1',
      structure: 'Double élimination',
      matchDuration: 'Meilleur des 3 manches',
      rounds: 'Jusqu\'à la grande finale',
    },
    rules: [
      { id: 'rule-008', description: 'Personnage libre.' },
      { id: 'rule-009', description: 'Micro-casques non autorisés.' },
    ],
    requiredLevel: 'Débutant',
    organizer: 'Gaming.Zone',
    contactEmail: 'tournois@gaming.zone',
    category: 'Fighting',
  },
  {
    id: 'trn-004',
    title: 'LEAGUE OF LEGENDS - CLASH',
    slug: 'league-of-legends-clash',
    game: {
      id: 'lol',
      name: 'League of Legends',
      platform: 'PC',
      icon: '/icons/games/lol.png',
    },
    imageUrl: '/images/tournaments/lol-poster.jpg',
    description: "Rassemblez votre équipe et partez à la conquête de la Faille de l'invocateur. Un tournoi stratégique pour les invocateurs expérimentés.",
    status: 'live', // Ce tournoi est en cours
    startDate: createDate(-1, 10), // Commencé hier à 10h
    endDate: createDate(0, 18), // Finit aujourd'hui à 18h
    location: 'online',
    prizePool: {
      total: 100000,
      prizes: [
        { rank: '1st', amount: 60000, description: 'Gains en cash' },
        { rank: '2nd', amount: 30000, description: 'Gains en cash' },
        { rank: '3rd', amount: 10000, description: 'Gains en cash' },
      ],
    },
    participants: {
      current: 4,
      max: 8,
      type: 'team',
      teamSize: 5,
    },
    registrationFee: 25000, // Par équipe
    registrationDeadline: createDate(-2, 23),
    format: {
      mode: '5 vs 5',
      structure: 'Phase de groupes puis élimination directe', // <-- CORRIGÉ ICI
      matchDuration: 'Best of 3',
      rounds: 'Quarts de finale, Demi-finales, Finale',
    },
    rules: [
      { id: 'rule-010', description: 'Draft de champions standard.' },
      { id: 'rule-011', description: 'Interdiction de rage quit.' },
    ],
    requiredLevel: 'Expert',
    organizer: 'Gaming.Zone',
    contactEmail: 'tournois@gaming.zone',
    liveStreamUrl: 'https://twitch.tv/gamingzonecm', // Exemple d'URL de stream
    viewers: 234,
    category: 'LOL',
  },
  {
    id: 'trn-005',
    title: 'VALORANT - DEFUSE CHALLENGE',
    slug: 'valorant-defuse-challenge',
    game: {
      id: 'valorant',
      name: 'Valorant',
      platform: 'PC',
      icon: '/icons/games/valorant.png',
    },
    imageUrl: '/images/tournaments/valorant-poster.jpg',
    description: "Prenez les armes, maîtrisez vos agents et remportez la victoire. Un tournoi tactique pour les fans de FPS compétitifs.",
    status: 'upcoming',
    startDate: createDate(14, 15), // Dans 14 jours, à 15h
    endDate: createDate(14, 21),
    location: 'online',
    prizePool: {
      total: 70000,
      prizes: [
        { rank: '1st', amount: 40000, description: 'Gains en cash' },
        { rank: '2nd', amount: 20000, description: 'Gains en cash' },
        { rank: '3rd', amount: 10000, description: 'Gains en cash' },
      ],
    },
    participants: {
      current: 6,
      max: 16,
      type: 'team',
      teamSize: 5,
    },
    registrationFee: 20000, // Par équipe
    registrationDeadline: createDate(13, 23),
    format: {
      mode: '5 vs 5',
      structure: 'Élimination directe', // <-- CORRIGÉ ICI
      matchDuration: 'Best of 1 (phases initiales), Best of 3 (demi-finales, finale)',
      rounds: 'Quarts de finale, Demi-finales, Finale',
    },
    rules: [
      { id: 'rule-012', description: 'Agents et armes autorisés.' },
      { id: 'rule-013', description: 'Pas de smurfing.' },
    ],
    requiredLevel: 'Intermédiaire',
    organizer: 'Gaming.Zone',
    contactEmail: 'tournois@gaming.zone',
    category: 'Other', // Peut-être créer une catégorie 'FPS'
  },
  {
    id: 'trn-006',
    title: 'FORNITE - DUO BUILD BATTLE',
    slug: 'fortnite-duo-build-battle',
    game: {
      id: 'fortnite',
      name: 'Fortnite',
      platform: 'Multi-plateforme',
      icon: '/icons/games/fortnite.png',
    },
    imageUrl: '/images/tournaments/fortnite-poster.jpg',
    description: "Construisez, combattez, gagnez ! Un tournoi Fortnite en duo pour les constructeurs les plus agiles et les tireurs d'élite.",
    status: 'upcoming',
    startDate: createDate(20, 16),
    endDate: createDate(20, 22),
    location: 'online',
    prizePool: {
      total: 60000,
      prizes: [
        { rank: '1st', amount: 35000, description: 'V-Bucks + cash' },
        { rank: '2nd', amount: 15000, description: 'V-Bucks + cash' },
        { rank: '3rd', amount: 10000, description: 'V-Bucks' },
      ],
    },
    participants: {
      current: 10,
      max: 20,
      type: 'team',
      teamSize: 2,
    },
    registrationFee: 10000, // Par équipe
    registrationDeadline: createDate(19, 23),
    format: {
      mode: 'Duo',
      structure: 'Qualificatifs + Finale', // <-- CORRIGÉ ICI
      matchDuration: 'Plusieurs manches',
      rounds: 'Top 5 par manche pour la finale',
    },
    rules: [
      { id: 'rule-014', description: 'Pas de triche logicielle.' },
      { id: 'rule-015', description: 'Communication en jeu permise.' },
    ],
    requiredLevel: 'Intermédiaire',
    organizer: 'Gaming.Zone',
    contactEmail: 'tournois@gaming.zone',
    category: 'Other',
  },
  {
    id: 'trn-007',
    title: 'ROCKET LEAGUE - 3V3 ARENA',
    slug: 'rocket-league-3v3-arena',
    game: {
      id: 'rocketleague',
      name: 'Rocket League',
      platform: 'Multi-plateforme',
      icon: '/icons/games/rocketleague.png',
    },
    imageUrl: '/images/tournaments/rocketleague-poster.jpg',
    description: "Le football rencontre les voitures-fusées ! Un tournoi explosif en 3v3 pour les rois de l'arène.",
    status: 'finished', // Ce tournoi est terminé
    startDate: createDate(-10, 16),
    endDate: createDate(-10, 20),
    location: 'onsite',
    address: 'Gaming.Zone, Rue 123, Yaoundé',
    prizePool: {
      total: 40000,
      prizes: [
        { rank: '1st', amount: 25000, description: 'Gains en cash' },
        { rank: '2nd', amount: 15000, description: 'Gains en cash' },
      ],
    },
    participants: {
      current: 8,
      max: 8,
      type: 'team',
      teamSize: 3,
    },
    registrationFee: 15000, // Par équipe
    registrationDeadline: createDate(-11, 23),
    format: {
      mode: '3 vs 3',
      structure: 'Élimination directe', // <-- CORRIGÉ ICI
      matchDuration: '5 minutes par match',
      rounds: 'Demi-finales et Finale',
    },
    rules: [
      { id: 'rule-016', description: 'Voitures de base autorisées.' },
      { id: 'rule-017', description: 'Utilisation de boosts limitée.' },
    ],
    requiredLevel: 'Intermédiaire',
    organizer: 'Gaming.Zone',
    contactEmail: 'tournois@gaming.zone',
    result: {
      winnerId: 'team-alpha',
      winnerName: 'Team Alpha',
    },
    category: 'Racing',
  },
  {
    id: 'trn-008',
    title: 'PUBG MOBILE - SQUAD SHOWDOWN',
    slug: 'pubg-mobile-squad-showdown',
    game: {
      id: 'pubg-mobile',
      name: 'PUBG Mobile',
      platform: 'Mobile',
      icon: '/icons/games/pubg-mobile.png',
    },
    imageUrl: '/images/tournaments/pubgmobile-poster.jpg',
    description: "Le classique Battle Royale sur mobile. Formez votre squad et soyez la dernière équipe debout pour la gloire !",
    status: 'upcoming',
    startDate: createDate(25, 17),
    endDate: createDate(25, 23),
    location: 'online',
    prizePool: {
      total: 50000,
      prizes: [
        { rank: '1st', amount: 30000, description: 'Cash + UC' },
        { rank: '2nd', amount: 15000, description: 'Cash + UC' },
        { rank: '3rd', amount: 5000, description: 'UC' },
      ],
    },
    participants: {
      current: 15,
      max: 20,
      type: 'team',
      teamSize: 4,
    },
    registrationFee: 10000, // Par équipe
    registrationDeadline: createDate(24, 23),
    format: {
      mode: 'Squads (4 joueurs)',
      structure: 'Plusieurs manches avec un système de points', // <-- CORRIGÉ ICI
      matchDuration: 'Standard Battle Royale',
      rounds: 'Top 3 des matchs pour la qualification',
    },
    rules: [
      { id: 'rule-018', description: 'Utilisation d\'émulateurs interdite.' },
      { id: 'rule-019', description: 'Connexion stable requise.' },
    ],
    requiredLevel: 'Intermédiaire',
    organizer: 'Gaming.Zone',
    contactEmail: 'tournois@gaming.zone',
    category: 'Other',
  },
];