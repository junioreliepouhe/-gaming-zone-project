// src/types/restaurant.ts

// --- Types pour les plats individuels ---
export type ProductCategory = 'Pizzas' | 'Burgers' | 'Boissons' | 'Snacks' | 'Desserts' | 'Combos';
export type FoodFilter = 'Végétarien' | 'Sans gluten' | 'Halal';
export type FoodSortOption = 'Populaire' | 'Prix croissant' | 'Prix décroissant' | 'Nouveau';

export interface Review {
  userId: string;
  userName: string;
  rating: number; // ex: 1-5
  comment: string;
  date: string; // ISO string
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  price: number; // En FCFA
  imageUrl: string;
  stock: number; // Nombre d'articles disponibles
  preparationTimeMinutes: number;
  averageRating: number; // Note moyenne, ex: 4.8
  reviewCount: number; // Nombre d'avis
  isVegetarian?: boolean; // Optionnel
  isGlutenFree?: boolean; // Optionnel
  isHalal?: boolean; // Optionnel
  isActive: boolean; // Si le plat est activé/désactivé par l'admin
}

// --- Types pour les Combos (offres groupées) ---
export interface ComboItem {
  type: 'service' | 'food';
  refId: string; // ID du service ou du plat inclus
  name: string; // Nom de l'élément dans le combo
  quantity?: number; // Quantité si c'est un plat
  durationHours?: number; // Durée si c'est un service (ex: 2h PC Gaming)
}

export interface Combo {
  id: string;
  name: string;
  description: string; // Description du combo, ex: "2h PC Gaming + Pizza + Boisson"
  items: ComboItem[]; // Liste des éléments inclus
  originalPrice: number; // Prix si achetés séparément
  comboPrice: number; // Prix réduit du combo
  imageUrl: string;
  isActive: boolean;
  isPopular?: boolean; // Pour les badges "Populaire"
}


// --- Types pour le panier ---
export interface CartItem {
  id: string; // ID du MenuItem ou Combo
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string; // Image du produit dans le panier
}

export interface ShoppingCart {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}