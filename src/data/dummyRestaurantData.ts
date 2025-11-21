// src/data/dummyRestaurantData.ts

// Ajout de FoodSortOption à l'importation
import { MenuItem, Combo, FoodFilter, FoodSortOption } from '@/types/restaurant';

export const DUMMY_MENU_ITEMS: MenuItem[] = [
  // --- Pizzas ---
  {
    id: 'pizza-fortnite',
    name: 'Pizza Fortnite',
    description: '4 fromages, olives, poivrons, champignons, sauce tomate.',
    category: 'Pizzas',
    price: 3500,
    imageUrl: '/images/restaurant/pizza-fortnite.jpg',
    stock: 5,
    preparationTimeMinutes: 20,
    averageRating: 4.8,
    reviewCount: 127,
    isVegetarian: true,
    isActive: true,
  },
  {
    id: 'pizza-minecraft',
    name: 'Pizza Minecraft',
    description: 'Pepperoni, mozzarella, basilic frais.',
    category: 'Pizzas',
    price: 3800,
    imageUrl: '/images/restaurant/pizza-minecraft.jpg',
    stock: 2,
    preparationTimeMinutes: 20,
    averageRating: 4.5,
    reviewCount: 98,
    isHalal: true,
    isActive: true,
  },
  {
    id: 'pizza-valorant',
    name: 'Pizza Valorant',
    description: 'Poulet grillé, oignons rouges, sauce barbecue.',
    category: 'Pizzas',
    price: 4200,
    imageUrl: '/images/restaurant/pizza-valorant.jpg',
    stock: 8,
    preparationTimeMinutes: 25,
    averageRating: 4.6,
    reviewCount: 75,
    isHalal: true,
    isActive: true,
  },

  // --- Burgers ---
  {
    id: 'burger-level-up',
    name: 'Burger Level Up',
    description: 'Double steak, cheddar, bacon croustillant, sauce secrète Gaming.Zone.',
    category: 'Burgers',
    price: 4500,
    imageUrl: '/images/restaurant/burger-levelup.jpg',
    stock: 10,
    preparationTimeMinutes: 15,
    averageRating: 4.9,
    reviewCount: 210,
    isActive: true,
  },
  {
    id: 'burger-vegetarien',
    name: 'Burger Végétarien',
    description: 'Galette de légumes, avocat, tomate, sauce yaourt à la menthe.',
    category: 'Burgers',
    price: 3900,
    imageUrl: '/images/restaurant/burger-veggie.jpg',
    stock: 7,
    preparationTimeMinutes: 18,
    averageRating: 4.7,
    reviewCount: 80,
    isVegetarian: true,
    isActive: true,
  },

  // --- Boissons ---
  {
    id: 'coca-cola',
    name: 'Coca-Cola 50cl',
    description: 'La boisson gazeuse classique.',
    category: 'Boissons',
    price: 500,
    imageUrl: '/images/restaurant/coca-cola.jpg',
    stock: 50,
    preparationTimeMinutes: 2,
    averageRating: 4.7,
    reviewCount: 300,
    isActive: true,
  },
  {
    id: 'gaming-juice',
    name: 'Gaming Juice (Boisson Énergisante)',
    description: 'Boostez vos performances avec notre boisson énergisante spéciale.',
    category: 'Boissons',
    price: 1200,
    imageUrl: '/images/restaurant/gaming-juice.jpg',
    stock: 20,
    preparationTimeMinutes: 2,
    averageRating: 4.9,
    reviewCount: 150,
    isActive: true,
  },

  // --- Snacks ---
  {
    id: 'frites-cheese',
    name: 'Frites Cheesy',
    description: 'Frites croustillantes nappées de sauce cheddar fondue.',
    category: 'Snacks',
    price: 2000,
    imageUrl: '/images/restaurant/frites-cheese.jpg',
    stock: 15,
    preparationTimeMinutes: 10,
    averageRating: 4.6,
    reviewCount: 180,
    isActive: true,
  },
  {
    id: 'nuggets',
    name: 'Nuggets de Poulet (x6)',
    description: 'Servis avec une sauce au choix (barbecue, miel-moutarde).',
    category: 'Snacks',
    price: 2500,
    imageUrl: '/images/restaurant/nuggets.jpg',
    stock: 12,
    preparationTimeMinutes: 12,
    averageRating: 4.5,
    reviewCount: 90,
    isHalal: true,
    isActive: true,
  },

  // --- Desserts ---
  {
    id: 'brownie-gamer',
    name: 'Brownie Gamer',
    description: 'Brownie au chocolat fondant avec pépites de M&Ms.',
    category: 'Desserts',
    price: 1800,
    imageUrl: '/images/restaurant/brownie-gamer.jpg',
    stock: 7,
    preparationTimeMinutes: 5,
    averageRating: 4.8,
    reviewCount: 60,
    isActive: true,
  },
];

export const DUMMY_COMBOS: Combo[] = [
  {
    id: 'combo-gamer-pro',
    name: 'Combo Gamer Pro',
    description: '2h de PC Gaming + Pizza au choix + Boisson 50cl.',
    items: [
      { type: 'service', refId: 'pc-gaming-premium', name: '2h PC Gaming', durationHours: 2 },
      { type: 'food', refId: 'any-pizza', name: 'Pizza au choix' }, // 'any-pizza' est une valeur fictive pour le choix
      { type: 'food', refId: 'any-drink', name: 'Boisson 50cl' }, // 'any-drink' est une valeur fictive pour le choix
    ],
    originalPrice: 7000, // Exemple: 2h PC (3000) + Pizza (3500) + Boisson (500) = 7000
    comboPrice: 6000,
    imageUrl: '/images/restaurant/combo-gamer-pro.jpg',
    isActive: true,
    isPopular: true,
  },
  {
    id: 'combo-duo-gaming',
    name: 'Combo Duo Gaming',
    description: '4h de PlayStation 5 + 2 Burgers au choix + 2 Boissons.',
    items: [
      { type: 'service', refId: 'ps5-station', name: '4h PlayStation 5', durationHours: 4 },
      { type: 'food', refId: 'any-burger', name: '2 Burgers au choix', quantity: 2 },
      { type: 'food', refId: 'any-drink', name: '2 Boissons', quantity: 2 },
    ],
    originalPrice: 12000, // Exemple: 4h PS5 (6000) + 2 Burgers (9000) + 2 Boissons (1000) = 16000 (ajusté pour l'exemple)
    comboPrice: 10000,
    imageUrl: '/images/restaurant/combo-duo-gaming.jpg',
    isActive: true,
  },
];

export const RESTAURANT_FILTERS: FoodFilter[] = ['Végétarien', 'Sans gluten', 'Halal'];
export const RESTAURANT_SORT_OPTIONS: FoodSortOption[] = ['Populaire', 'Prix croissant', 'Prix décroissant', 'Nouveau'];