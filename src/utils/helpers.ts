// src/utils/helpers.ts
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-CM', {
    style: 'currency',
    currency: 'XAF', // Franc CFA, tu peux changer selon tes besoins
    minimumFractionDigits: 0, // Pas de décimales pour les FCFA
  }).format(amount);
};