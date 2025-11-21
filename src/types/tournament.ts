// src/types/tournament.ts
export interface Prize {
  rank: string;
  amount: number;
  description: string;
}

export interface Rule {
  id: string;
  description: string;
}

export interface Tournament {
  id: string;
  title: string;
  slug: string;
  game: {
    id: string;
    name: string;
    platform: string;
    icon: string; // Chemin vers l'icône du jeu
  };
  imageUrl: string; // Chemin vers l'image du poster du tournoi
  description: string;
  status: 'upcoming' | 'live' | 'finished';
  startDate: string; // Format ISO string
  endDate: string; // Format ISO string
  location: 'onsite' | 'online';
  address?: string; // Optionnel si online
  prizePool: {
    total: number;
    prizes: Prize[];
  };
  participants: {
    current: number;
    max: number;
    type: 'player' | 'team';
    teamSize?: number; // Optionnel si type est 'player'
  };
  registrationFee: number;
  registrationDeadline: string; // Format ISO string
  format: {
    mode: string; // Ex: '1 vs 1', 'Squads (4 joueurs)'
    structure: string; // Ex: 'Élimination directe', 'Double élimination'
    matchDuration: string;
    rounds: string;
  };
  rules: Rule[];
  requiredLevel: 'Débutant' | 'Intermédiaire' | 'Expert';
  organizer: string;
  contactEmail: string;
  category: string; // Ex: 'FIFA', 'COD', 'Fighting'
  liveStreamUrl?: string; // Optionnel si le tournoi est live
  viewers?: number; // Optionnel si le tournoi est live
  result?: { // Optionnel si le tournoi est terminé
    winnerId: string;
    winnerName: string;
  };
}