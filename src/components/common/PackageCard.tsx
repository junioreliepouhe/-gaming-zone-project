// E:\gaming-zone-project\src\components\common\PackageCard.tsx
import React from 'react';
import { Info, CheckCircle2, CalendarDays, XCircle } from 'lucide-react'; // Gift supprimé

interface PackageCardProps {
  title: string;
  price: string;
  normalPrice: string;
  economy: string;
  details: string[];
  advantages: string[];
  validity: string;
  importantNotes: string[];
  badge?: string; // ex: "⭐ PLUS POPULAIRE"
}

const PackageCard: React.FC<PackageCardProps> = ({
  title, price, normalPrice, economy, details, advantages, validity, importantNotes, badge
}) => (
  <div className="bg-gray-800 rounded-lg p-6 shadow-xl border border-purple-700 flex flex-col h-full relative animate-slide-up">
    {badge && (
      <span className="absolute top-0 right-0 bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-bl-lg">
        {badge}
      </span>
    )}
    <h3 className="text-3xl font-bold text-purple-400 mb-3 text-center">{title}</h3>
    <p className="text-lg text-gray-300 mb-6 text-center">
      <span className="text-4xl font-extrabold text-white">{price}</span> FCFA
    </p>

    <div className="bg-gray-900 rounded-md p-4 mb-6">
      <div className="flex justify-between text-gray-300 text-lg">
        <span>Prix normal :</span>
        <span className="line-through">{normalPrice}</span>
      </div>
      <div className="flex justify-between text-white text-xl font-bold mt-1">
        <span>Votre prix :</span>
        <span>{price}</span>
      </div>
      <div className="text-green-400 text-lg font-bold mt-3 text-center">
        💚 ÉCONOMIE : {economy}
      </div>
    </div>

    <div className="mb-6 flex-grow">
      <h4 className="text-xl font-semibold text-white mb-3 flex items-center"><Info className="w-5 h-5 mr-2 text-blue-400" /> Détails du forfait :</h4>
      <ul className="text-gray-300 text-base space-y-1">
        {details.map((item, i) => (
          <li key={i} className="flex items-start">
            <span className="mr-2">•</span> {item}
          </li>
        ))}
      </ul>
      <h4 className="text-xl font-semibold text-white mt-6 mb-3 flex items-center"><CheckCircle2 className="w-5 h-5 mr-2 text-green-400" /> Avantages supplémentaires :</h4>
      <ul className="text-gray-300 text-base space-y-1">
        {advantages.map((item, i) => (
          <li key={i} className="flex items-center">
            <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> {item}
          </li>
        ))}
      </ul>
      <h4 className="text-xl font-semibold text-white mt-6 mb-3 flex items-center"><CalendarDays className="w-5 h-5 mr-2 text-yellow-400" /> Durée de validité :</h4>
      <p className="text-gray-300 text-base">{validity}</p>
      <h4 className="text-xl font-semibold text-white mt-6 mb-3 flex items-center"><XCircle className="w-5 h-5 mr-2 text-red-400" /> Important :</h4>
      <ul className="text-gray-300 text-base space-y-1">
        {importantNotes.map((item, i) => (
          <li key={i} className="flex items-start">
            <span className="mr-2">•</span> {item}
          </li>
        ))}
      </ul>
    </div>

    <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 mt-auto">
      💳 ACHETER CE FORFAIT
    </button>
    <p className="text-sm text-gray-400 text-center mt-2">Paiement sécurisé par CinetPay</p>
  </div>
);

export default PackageCard;