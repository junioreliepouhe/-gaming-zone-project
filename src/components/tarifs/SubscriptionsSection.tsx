// E:\gaming-zone-project\src\components\tarifs\SubscriptionsSection.tsx
import React from 'react';
import SubscriptionCard from '../common/SubscriptionCard'; // Importe le composant commun
import { Crown } from 'lucide-react'; // Icône pour le titre de section

const SubscriptionsSection: React.FC = () => {
  return (
    <section id="abonnements-vip" className="mb-20 pt-16 -mt-16">
      <h2 className="text-5xl font-extrabold text-center text-purple-500 mb-12 animate-fade-in flex items-center justify-center">
        <Crown className="w-12 h-12 mr-4 text-purple-400" /> Abonnements VIP - Accès Récurrent
      </h2>
      <p className="text-xl text-center text-gray-300 mb-10 max-w-3xl mx-auto">
        Idéal pour les joueurs réguliers. Paiement mensuel automatique - Résiliable à tout moment.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Bronze */}
        <SubscriptionCard
          title="ABONNEMENT BRONZE"
          pricePerMonth="30.000"
          hoursPerDay="2 heures"
          totalHoursPerMonth="60 heures par mois"
          hourlyCost="500FCFA/heure"
          economyPercent="67%"
          servicesIncluded={["PC Gaming illimité", "PS5 / Xbox illimité", "VR : 1 heure par semaine", "Arcade illimité"]}
          vipAdvantages={["Réservation prioritaire (12h à l'avance)", "-10% sur restaurant", "50 points fidélité par mois"]}
          paymentDetails={["Prélèvement automatique le 1er du mois", "Premier mois : paiement immédiat"]}
          commitment={["Aucun engagement minimum", "Résiliation à tout moment", "Valable jusqu'à fin du mois de résiliation"]}
          dailyLimit={["Maximum 2h par jour calendaire", "Reset à minuit", "Heures non reportées"]}
        />
        {/* Silver */}
        <SubscriptionCard
          title="ABONNEMENT SILVER"
          badge="🔥 LE PLUS POPULAIRE"
          pricePerMonth="50.000"
          hoursPerDay="4 heures"
          totalHoursPerMonth="120 heures par mois"
          hourlyCost="417FCFA/heure"
          economyPercent="73%"
          servicesIncluded={["PC Gaming illimité", "PS5 / Xbox illimité", "VR : 2 heures par semaine (8h/mois)", "Arcade illimité"]}
          vipAdvantages={[
            "Réservation prioritaire (24h à l'avance)",
            "-20% sur tous les plats du restaurant",
            "-30% sur inscriptions tournois",
            "150 points fidélité par mois",
            "Guest pass : 4 invitations gratuites/mois (offrez 2h à 4 amis différents)",
            "Accès événements exclusifs membres",
            "Badge 'Silver Member' sur profil"
          ]}
          paymentDetails={[
            "Prélèvement automatique le 1er du mois",
            "Ou rechargement manuel avant expiration",
            "Premier mois : paiement immédiat"
          ]}
          commitment={["Aucun engagement minimum", "Résiliation à tout moment", "Valable jusqu'à fin du mois de résiliation"]}
          dailyLimit={["Maximum 4h par jour calendaire", "Reset à minuit", "Heures non reportées au lendemain"]}
        />
        {/* Gold */}
        <SubscriptionCard
          title="ABONNEMENT GOLD"
          pricePerMonth="80.000"
          hoursPerDay="ILLIMITÉ"
          totalHoursPerMonth="Illimité"
          hourlyCost="Variable, mais maximales économies"
          economyPercent="Maximale"
          servicesIncluded={["PC Gaming illimité", "PS5 / Xbox illimité", "VR : 4 heures par semaine (16h/mois)", "Arcade illimité"]}
          vipAdvantages={[
            "Réservation prioritaire (48h à l'avance)",
            "-30% sur tous les plats du restaurant",
            "-50% sur inscriptions tournois",
            "300 points fidélité par mois",
            "Guest pass : Accès illimité pour 2 amis simultanément",
            "Accès VIP événements exclusifs",
            "Badge 'Gold Member' sur profil",
            "Accès au salon VIP privé"
          ]}
          paymentDetails={[
            "Prélèvement automatique le 1er du mois",
            "Premier mois : paiement immédiat"
          ]}
          commitment={["Aucun engagement minimum", "Résiliation à tout moment", "Valable jusqu'à fin du mois de résiliation"]}
          dailyLimit={["Pas de limite quotidienne", "Jouez autant que vous voulez !"]}
        />
      </div>
    </section>
  );
};

export default SubscriptionsSection;