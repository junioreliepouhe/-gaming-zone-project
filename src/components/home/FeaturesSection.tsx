// src/components/home/FeaturesSection.tsx
import React from 'react';
import { Monitor, Gamepad2, Headset, Utensils, Zap, Trophy } from 'lucide-react'; // Icônes pour les fonctionnalités

// Définition d'un type pour les données d'une fonctionnalité
interface FeatureData {
  id: number;
  icon: React.ElementType; // Type pour le composant icône de Lucide
  title: string;
  description: string;
}

// Données statiques pour le design (à remplacer par la lecture de Firebase)
const DUMMY_FEATURES: FeatureData[] = [
  {
    id: 1,
    icon: Monitor,
    title: "PC Gaming Haut de Gamme",
    description: "Des machines de guerre avec RTX 4080 et écrans 144Hz pour une immersion totale.",
  },
  {
    id: 2,
    icon: Gamepad2,
    title: "Consoles Next-Gen (PS5)",
    description: "Découvrez les derniers titres sur PlayStation 5, seul ou entre amis.",
  },
  {
    id: 3,
    icon: Headset,
    title: "Expérience VR Immersive",
    description: "Plongez dans des mondes virtuels époustouflants avec nos casques VR de pointe.",
  },
  {
    id: 4,
    icon: Utensils,
    title: "Restaurant Gaming Intégré",
    description: "Savourez burgers, snacks et boissons sans quitter votre partie.",
  },
  {
    id: 5,
    icon: Zap,
    title: "Espace Arcade Rétro",
    description: "Revivez la nostalgie avec nos bornes d'arcade classiques et jeux cultes.",
  },
  {
    id: 6,
    icon: Trophy,
    title: "Tournois & Événements",
    description: "Participez à nos compétitions régulières et gagnez des prix exclusifs.",
  },
];

const FeatureCard: React.FC<{ feature: FeatureData }> = ({ feature }) => {
  const Icon = feature.icon; // Le composant icône
  return (
    <div className="flex flex-col items-center text-center bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700 hover:border-yellow-400 transition-colors duration-300 transform hover:-translate-y-2">
      <div className="p-4 bg-yellow-400 rounded-full mb-6 shadow-md">
        <Icon className="w-10 h-10 text-gray-900" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
      <p className="text-gray-300 text-base leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
};

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-gray-950">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-white mb-12">
          ✨ NOS SERVICES ET FONCTIONNALITÉS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DUMMY_FEATURES.map(feature => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;