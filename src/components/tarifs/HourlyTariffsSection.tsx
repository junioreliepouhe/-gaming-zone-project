// E:\gaming-zone-project\src\components\tarifs\HourlyTariffsSection.tsx
import React from 'react';
import ServiceTariffCard from '../common/ServiceTariffCard'; // Importe le composant commun
import { Gamepad2 } from 'lucide-react'; // Icône pour le titre de section

const HourlyTariffsSection: React.FC = () => {
  return (
    <section id="tarifs-horaires" className="mb-20 pt-16 -mt-16"> {/* pt et -mt pour le scroll anchor */}
      <h2 className="text-5xl font-extrabold text-center text-purple-500 mb-12 animate-fade-in flex items-center justify-center">
        <Gamepad2 className="w-12 h-12 mr-4 text-purple-400" /> Tarifs par Type de Jeu
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ServiceTariffCard
          title="🖥️ PC GAMING RTX 4080"
          subtitle="Le plus puissant pour les jeux AAA"
          imageSrc="/images/pc-gaming-setup.jpg" // À remplacer par une vraie image
          description="Plongez dans l'action avec nos PC ultra-performants, équipés des dernières cartes graphiques RTX 4080 pour une expérience de jeu inégalée."
          hourlyRates={[
            { hours: "1 heure", price: "1.500FCFA" },
            { hours: "2 heures", price: "2.800FCFA", economy: "-200FCFA" },
            { hours: "3 heures", price: "4.000FCFA", economy: "-500FCFA" },
            { hours: "4 heures", price: "5.000FCFA", economy: "-1.000FCFA" },
            { hours: "5 heures", price: "6.000FCFA", economy: "-1.500FCFA" },
            { hours: "Journée (8h)", price: "9.000FCFA", economy: "-3.000FCFA" },
          ]}
          howItWorks={[
            "Prix dégressif : plus vous jouez, moins vous payez par heure",
            "Exemple : 3h = 1.333FCFA/h au lieu de 1.500FCFA"
          ]}
          included={[
            "Tous les jeux installés (45 jeux)",
            "Internet fibre ultra-rapide",
            "Casque gaming premium",
            "Clavier/souris gaming RGB",
            "Chaise gaming confortable",
            "Support technique sur place",
            "Climatisation"
          ]}
          popularity="⭐⭐⭐⭐⭐ (4.9/5)"
          popularityText="Le meilleur rapport qualité/prix !"
          connectionRequired={true}
        />
        <ServiceTariffCard
          title="🎮 PS5 Gaming"
          subtitle="L'expérience console nouvelle génération"
          imageSrc="/images/ps5-gaming-setup.jpg" // À remplacer
          description="Découvrez les exclusivités PlayStation 5 et profitez d'une immersion totale sur grand écran, manette en main."
          hourlyRates={[
            { hours: "1 heure", price: "1.200FCFA" },
            { hours: "2 heures", price: "2.300FCFA", economy: "-100FCFA" },
            { hours: "3 heures", price: "3.300FCFA", economy: "-300FCFA" },
          ]}
          howItWorks={["Profitez des jeux exclusifs PS5", "Tarifs plus bas car moins de coûts matériel"]}
          included={["Toutes les exclusivités PS5", "Manettes DualSense", "Écran Full HD/4K", "Casque gaming disponible"]}
          popularity="⭐⭐⭐⭐ (4.5/5)"
          connectionRequired={true}
        />
        <ServiceTariffCard
          title="🎮 Xbox Series X"
          subtitle="Le Game Pass à portée de main"
          imageSrc="/images/xbox-gaming-setup.jpg" // À remplacer
          description="Explorez le vaste catalogue du Xbox Game Pass avec la puissance de la Xbox Series X, pour des heures de divertissement."
          hourlyRates={[
            { hours: "1 heure", price: "1.200FCFA" },
            { hours: "2 heures", price: "2.300FCFA", economy: "-100FCFA" },
            { hours: "3 heures", price: "3.300FCFA", economy: "-300FCFA" },
          ]}
          howItWorks={["Accès au Xbox Game Pass", "Tarifs identiques à la PS5"]}
          included={["Accès Game Pass Ultimate", "Manettes Xbox Series", "Écran Full HD/4K", "Casque gaming disponible"]}
          popularity="⭐⭐⭐⭐ (4.3/5)"
          connectionRequired={true}
        />
         <ServiceTariffCard
          title="🌌 VR Meta Quest 3"
          subtitle="Plongez dans la réalité virtuelle"
          imageSrc="/images/vr-gaming-setup.jpg" // À remplacer
          description="Vivez une immersion totale avec nos casques VR Meta Quest 3, pour des expériences de jeu et d'exploration hors du commun."
          hourlyRates={[
            { hours: "30 min", price: "1.500FCFA" },
            { hours: "1 heure", price: "2.800FCFA" },
            { hours: "2 heures", price: "5.000FCFA" },
          ]}
          howItWorks={["Sessions courtes recommandées", "Expérience unique et maintenance intensive"]}
          included={["Casque Meta Quest 3", "Large choix de jeux VR", "Support et aide à l'utilisation"]}
          popularity="⭐⭐⭐⭐⭐ (4.7/5)"
          popularityText="Une expérience incroyable et immersive !"
          connectionRequired={true}
        />
        <ServiceTariffCard
          title="🕹️ Arcade Rétro"
          subtitle="Voyagez dans le temps avec nos bornes"
          imageSrc="/images/arcade-retro-setup.jpg" // À remplacer
          description="Retrouvez l'ambiance des salles d'arcade d'antan avec nos bornes rétro, parfaites pour la nostalgie ou pour découvrir les classiques."
          hourlyRates={[
            { hours: "1 heure", price: "500FCFA" },
            { hours: "2 heures", price: "900FCFA", economy: "-100FCFA" },
            { hours: "3 heures", price: "1.200FCFA", economy: "-300FCFA" },
          ]}
          howItWorks={["Idéal familles et débutants", "Prix attractifs pour la nostalgie"]}
          included={["Accès à une multitude de jeux rétro", "Bornes d'arcade classiques", "Ambiance conviviale"]}
          popularity="⭐⭐⭐⭐ (4.2/5)"
          connectionRequired={false}
        />
      </div>
    </section>
  );
};

export default HourlyTariffsSection;