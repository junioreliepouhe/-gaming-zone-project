// E:\gaming-zone-project\src\components\tarifs\PackagesSection.tsx
import React from 'react';
import PackageCard from '../common/PackageCard'; // Importe le composant commun
import { Gift } from 'lucide-react'; // Icône pour le titre de section

const PackagesSection: React.FC = () => {
  return (
    <section id="forfaits-heures" className="mb-20 pt-16 -mt-16">
      <h2 className="text-5xl font-extrabold text-center text-purple-500 mb-12 animate-fade-in flex items-center justify-center">
        <Gift className="w-12 h-12 mr-4 text-purple-400" /> Forfaits Heures - Économisez jusqu&apos;à 40% ! {/* Correction ici */}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <PackageCard
          title="🎮 FORFAIT DÉCOUVERTE - 10 HEURES"
          price="12.000"
          normalPrice="15.000FCFA"
          economy="3.000FCFA (20%)"
          details={[
            "10 heures de jeu à utiliser",
            "Soit 1.200FCFA/heure",
            "Valable pendant 2 mois",
            "Utilisable sur tous les services (PC, Consoles, Arcade)",
            "VR: compte double (1h VR = 2h forfait)"
          ]}
          advantages={[
            "Divisible en plusieurs sessions",
            "Pas de date imposée",
            "50 points fidélité offerts",
          ]}
          validity="2 mois à partir de la date d'achat"
          importantNotes={[
            "Heures non remboursables",
            "Suivi en temps réel dans votre dashboard"
          ]}
        />
        <PackageCard
          title="🎮 FORFAIT GAMER - 20 HEURES"
          badge="⭐ PLUS POPULAIRE"
          price="22.000"
          normalPrice="30.000FCFA"
          economy="8.000FCFA (27%)"
          details={[
            "20 heures de jeu à utiliser",
            "Soit 1.100FCFA/heure (au lieu de 1.500FCFA)",
            "Valable pendant 3 mois",
            "Utilisable sur tous les services : PC Gaming ✅, PS5 / Xbox ✅, VR ✅ (compte double), Arcade ✅"
          ]}
          advantages={[
            "Transférable à un ami",
            "Divisible en plusieurs sessions",
            "Pas de date imposée",
            "Réservation prioritaire",
            "-10% sur restaurant",
            "200 points fidélité offerts"
          ]}
          validity="3 mois à partir de la date d'achat (Prolongation possible moyennant frais)"
          importantNotes={[
            "Heures non remboursables",
            "Mais transférables à un autre compte",
            "Suivi en temps réel dans votre dashboard"
          ]}
        />
        <PackageCard
          title="🎮 FORFAIT PRO - 50 HEURES"
          price="49.000"
          normalPrice="75.000FCFA"
          economy="26.000FCFA (35%)"
          details={[
            "50 heures de jeu à utiliser",
            "Soit 980FCFA/heure (le meilleur prix à l'heure !) 🔥",
            "Valable pendant 6 mois",
            "Utilisable sur tous les services : PC Gaming ✅, PS5 / Xbox ✅, VR ✅ (compte double), Arcade ✅"
          ]}
          advantages={[
            "Transférable à un ami",
            "Divisible en plusieurs sessions",
            "Réservation prioritaire",
            "-15% sur restaurant",
            "500 points fidélité offerts",
            "Accès anticipé aux nouvelles machines"
          ]}
          validity="6 mois à partir de la date d'achat (Prolongation possible moyennant frais)"
          importantNotes={[
            "Heures non remboursables",
            "Mais transférables à un autre compte",
            "Suivi en temps réel dans votre dashboard"
          ]}
        />
      </div>
    </section>
  );
};

export default PackagesSection;