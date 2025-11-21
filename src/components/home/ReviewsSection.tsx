// src/components/home/ReviewsSection.tsx
import React from 'react';
import { Star } from 'lucide-react'; // Icône étoile pour les notes

// Définition d'un type pour les données d'un témoignage
interface ReviewData {
  id: number;
  author: string;
  rating: number; // Note sur 5
  comment: string;
  date: string; // Date du témoignage
}

// Données statiques pour le design (à remplacer par la lecture de Firebase)
const DUMMY_REVIEWS: ReviewData[] = [
  {
    id: 1,
    author: "Kylian Mbappé", // Nom aléatoire
    rating: 5,
    comment: "Gaming.Zone est juste incroyable ! L'ambiance est folle, les PC sont des bêtes de course. Je recommande à 100% !",
    date: "14 juillet 2024",
  },
  {
    id: 2,
    author: "Jane Doe",
    rating: 4,
    comment: "Super endroit pour se détendre et jouer. Le restaurant est un vrai plus, j'ai adoré les burgers. Juste un peu bruyant parfois.",
    date: "10 juillet 2024",
  },
  {
    id: 3,
    author: "Chris Evans",
    rating: 5,
    comment: "La zone VR est une tuerie ! J'ai passé des heures à explorer. Le personnel est top et très accueillant.",
    date: "05 juillet 2024",
  },
  {
    id: 4,
    author: "Alice Wonderland",
    rating: 5,
    comment: "Ma nouvelle adresse préférée à Yaoundé pour le gaming. Tout est propre, moderne et l'équipement est au top niveau. Bravo !",
    date: "01 juillet 2024",
  },
];

const ReviewCard: React.FC<{ review: ReviewData }> = ({ review }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700 hover:border-yellow-400 transition-colors duration-300">
      <div className="flex items-center mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-500'
            }`}
          />
        ))}
        <span className="ml-3 text-lg font-semibold text-white">{review.author}</span>
      </div>
      <p className="text-gray-300 text-base italic leading-relaxed">
        &quot;{review.comment}&quot;
      </p>
      <p className="mt-4 text-sm text-gray-500 text-right">
        Publié le {review.date}
      </p>
    </div>
  );
};

const ReviewsSection = () => {
  return (
    <section className="py-20 bg-gray-900 border-t border-b border-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-white mb-12">
          💬 CE QUE DISENT NOS CLIENTS
        </h2>

        {/* Grille des témoignages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DUMMY_REVIEWS.map(review => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;