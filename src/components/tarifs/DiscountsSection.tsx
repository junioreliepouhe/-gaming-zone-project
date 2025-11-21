// E:\gaming-zone-project\src\components\tarifs\DiscountsSection.tsx
import React from 'react';
import DiscountCard from '../common/DiscountCard'; // Importe le composant commun
import { GraduationCap, Moon, Users, Cake } from 'lucide-react'; // Icônes pour les cartes

const DiscountsSection: React.FC = () => {
  return (
    <section id="reductions" className="mb-20 pt-16 -mt-16">
      <h2 className="text-5xl font-extrabold text-center text-purple-500 mb-12 animate-fade-in flex items-center justify-center">
        <GraduationCap className="w-12 h-12 mr-4 text-purple-400" /> Réductions & Promotions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <DiscountCard
          title="ÉTUDIANTS"
          icon={<GraduationCap className="w-8 h-8 text-purple-500" />}
          discount="-20% SUR TOUS LES TARIFS"
          conditions={[
            "Carte d'étudiant valide obligatoire",
            "Universités camerounaises reconnues",
            "Valable du lundi au vendredi 8h-18h",
          ]}
          example="Exemple : PC Gaming 1h = 1.200FCFA au lieu de 1.500FCFA"
          callToAction="📧 DEMANDER LA RÉDUCTION ÉTUDIANT"
          actionLink="/contact?subject=reduction-etudiant"
        />
        <DiscountCard
          title="TARIF NUIT"
          icon={<Moon className="w-8 h-8 text-purple-500" />}
          discount="-30% DE 22H À 6H DU MATIN"
          conditions={[
            "Pour les noctambules !",
            "Sessions minimum 2 heures",
          ]}
          example="Exemple : PC Gaming 4h = 3.500FCFA au lieu de 5.000FCFA"
          notes={["Disponible uniquement sur réservation", "Contactez-nous : +237 6XX XXX XXX"]}
          callToAction="📞 CONTACTER POUR RÉSERVATION NUIT"
          actionLink="/contact?subject=reservation-nuit"
        />
        <DiscountCard
          title="GROUPES (5+ personnes)"
          icon={<Users className="w-8 h-8 text-purple-500" />}
          discount="-15% POUR GROUPES DE 5 PERSONNES ET +"
          conditions={[
            "Parfait pour : Anniversaires, Team building entreprise, Soirées entre amis, LAN parties",
            "Possibilité de privatiser une zone",
            "Pizza party offerte pour 10+ personnes"
          ]}
          callToAction="📅 RÉSERVER POUR UN GROUPE"
          actionLink="/contact?subject=reservation-groupe"
        />
        <DiscountCard
          title="ANNIVERSAIRES"
          icon={<Cake className="w-8 h-8 text-purple-500" />}
          discount="FORMULE ANNIVERSAIRE : 45.000 FCFA"
          conditions={[
            "Inclus :",
            "3 heures gaming (jusqu'à 8 personnes)",
            "Zone privée décorée",
            "2 pizzas géantes",
            "8 boissons",
            "Gâteau d'anniversaire Gaming.Zone",
            "Photo souvenir de groupe",
            "500 points fidélité pour l'organisateur"
          ]}
          callToAction="🎉 ORGANISER MON ANNIVERSAIRE"
          actionLink="/contact?subject=formule-anniversaire"
        />
      </div>
    </section>
  );
};

export default DiscountsSection;