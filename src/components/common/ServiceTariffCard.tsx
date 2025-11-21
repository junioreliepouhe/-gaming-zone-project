// E:\gaming-zone-project\src\components\common\ServiceTariffCard.tsx
import React from 'react';
import { DollarSign, Info, CheckCircle2, Star } from 'lucide-react'; // XCircle supprimé

interface ServiceTariffCardProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  description: string;
  hourlyRates: { hours: string; price: string; economy?: string }[];
  howItWorks: string[];
  included: string[];
  popularity?: string;
  popularityText?: string;
  connectionRequired?: boolean;
}

const ServiceTariffCard: React.FC<ServiceTariffCardProps> = ({
  title, subtitle, imageSrc, description, hourlyRates, howItWorks, included, popularity, popularityText, connectionRequired
}) => (
  <div className="bg-gray-800 rounded-lg p-6 shadow-xl border border-purple-700 flex flex-col h-full animate-slide-up">
    <h3 className="text-2xl font-bold text-purple-400 mb-3">{title}</h3>
    <p className="text-sm text-gray-400 mb-4">{subtitle}</p>
    <div className="relative w-full h-48 mb-4 overflow-hidden rounded-md">
      {/* Remplacer par un composant Image de Next/image si les images sont locales */}
      <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
    </div>
    <p className="text-gray-300 text-base mb-6 flex-grow">{description}</p>

    <div className="mb-6">
      <h4 className="text-xl font-semibold text-white mb-3 flex items-center"><DollarSign className="w-5 h-5 mr-2 text-green-400" /> Tarifs à la demande</h4>
      <div className="bg-gray-900 rounded-md p-4 space-y-2">
        {hourlyRates.map((rate, i) => (
          <div key={i} className="flex justify-between items-center text-lg text-gray-200">
            <span>{rate.hours}</span>
            <span className="font-bold">{rate.price}</span>
            {rate.economy && <span className="text-green-400 text-sm ml-2">💚 {rate.economy}</span>}
          </div>
        ))}
      </div>
    </div>

    <div className="mb-6">
      <h4 className="text-xl font-semibold text-white mb-3 flex items-center"><Info className="w-5 h-5 mr-2 text-blue-400" /> Comment ça marche :</h4>
      <ul className="text-gray-300 text-base space-y-1">
        {howItWorks.map((item, i) => (
          <li key={i} className="flex items-start">
            <span className="mr-2">•</span> {item}
          </li>
        ))}
      </ul>
    </div>

    <div className="mb-6">
      <h4 className="text-xl font-semibold text-white mb-3 flex items-center"><CheckCircle2 className="w-5 h-5 mr-2 text-green-400" /> Inclus dans le prix :</h4>
      <ul className="text-gray-300 text-base space-y-1">
        {included.map((item, i) => (
          <li key={i} className="flex items-center">
            <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> {item}
          </li>
        ))}
      </ul>
    </div>

    {popularity && (
      <div className="mb-6">
        <h4 className="text-xl font-semibold text-white mb-3 flex items-center"><Star className="w-5 h-5 mr-2 text-yellow-400" /> Popularité :</h4>
        <p className="text-yellow-400 text-lg font-bold">{popularity}</p>
        {/* Correction de l'erreur d'échappement : utilisation de &quot; */}
        {popularityText && <p className="text-gray-300 italic">&quot;{popularityText}&quot;</p>} 
      </div>
    )}

    <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 mt-auto">
      🎮 RÉSERVER MAINTENANT
    </button>
    {connectionRequired && (
      <p className="text-sm text-red-400 text-center mt-2">⚠️ Connexion requise</p>
    )}
  </div>
);

export default ServiceTariffCard;