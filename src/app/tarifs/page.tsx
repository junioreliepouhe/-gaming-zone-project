// E:\gaming-zone-project\src\app\tarifs\page.tsx
import React from 'react';
import HeaderSection from '@/components/tarifs/HeaderSection';
import HourlyTariffsSection from '@/components/tarifs/HourlyTariffsSection';
import PackagesSection from '@/components/tarifs/PackagesSection';
import SubscriptionsSection from '@/components/tarifs/SubscriptionsSection';
import DiscountsSection from '@/components/tarifs/DiscountsSection';
import RestaurantMenuSection from '@/components/tarifs/RestaurantMenuSection';
import CalculatorSection from '@/components/tarifs/CalculatorSection';
import FAQSection from '@/components/tarifs/FAQSection';

// Définition des métadonnées spécifiques à la page (pour le SEO)
export const metadata = {
  title: 'Tarifs Gaming Zone - PC, PS5, Forfaits, Abonnements VIP',
  description: 'Découvrez les tarifs transparents de Gaming Zone. Prix à l\'heure pour PC RTX, consoles PS5/Xbox, forfaits heures économiques et abonnements VIP pour joueurs réguliers.',
};

/**
 * Page principale des Tarifs (assemblage des sections)
 * @returns Le composant de la page Tarifs
 */
const TarifsPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-950 text-white pt-24 px-4 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* 1. Header et Menu d'Ancres */}
        <HeaderSection />

        {/* 2. Tarifs Horaires (PC, Consoles, VR) */}
        <HourlyTariffsSection />

        {/* 3. Forfaits Heures Prépayées */}
        <PackagesSection />

        {/* 4. Abonnements Mensuels VIP */}
        <SubscriptionsSection />
        
        {/* 5. Réductions et Formules Spéciales */}
        <DiscountsSection />

        {/* 6. Calculateur de Prix Interactif */}
        <CalculatorSection />

        {/* 7. Menu du Restaurant Gaming Café */}
        <RestaurantMenuSection />
        
        {/* 8. Questions Fréquentes */}
        <FAQSection />

      </div>
      
      {/* Footer ou section Call-to-Action si nécessaire */}
      <section className="text-center py-16 mt-20 border-t border-purple-800">
        <h3 className="text-3xl font-bold text-gray-300">
          Prêt(e) à jouer ? {/* Correction ici : pas d'apostrophe simple directement */}
        </h3>
        <p className="text-xl text-purple-400 mt-4">
          Inscrivez-vous et commencez votre session dès aujourd&apos;hui ! {/* Correction ici */}
        </p>
        <button className="mt-6 bg-purple-600 hover:bg-purple-700 text-white font-extrabold py-4 px-10 rounded-full text-xl transition-transform duration-300 transform hover:scale-105">
          CRÉER MON COMPTE GAMING ZONE
        </button>
      </section>

    </main>
  );
};

export default TarifsPage;