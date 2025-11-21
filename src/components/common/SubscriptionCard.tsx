// E:\gaming-zone-project\src\components\common\SubscriptionCard.tsx
import React from 'react';
import { Gamepad2, CheckCircle2, Crown, DollarSign, CalendarDays, XCircle } from 'lucide-react';

interface SubscriptionCardProps {
  title: string;
  pricePerMonth: string;
  hoursPerDay: string;
  totalHoursPerMonth: string;
  hourlyCost: string;
  economyPercent: string;
  servicesIncluded: string[];
  vipAdvantages: string[];
  paymentDetails: string[];
  commitment: string[];
  dailyLimit: string[];
  badge?: string; // ex: "🔥 LE PLUS POPULAIRE"
}

const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  title, pricePerMonth, hoursPerDay, totalHoursPerMonth, hourlyCost, economyPercent,
  servicesIncluded, vipAdvantages, paymentDetails, commitment, dailyLimit, badge
}) => (
  <div className="bg-gray-800 rounded-lg p-6 shadow-xl border border-purple-700 flex flex-col h-full relative animate-slide-up">
    {badge && (
      <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
        {badge}
      </span>
    )}
    <h3 className="text-3xl font-bold text-purple-400 mb-3 text-center">{title}</h3>
    <p className="text-lg text-gray-300 mb-6 text-center">
      <span className="text-4xl font-extrabold text-white">{pricePerMonth}</span> FCFA / MOIS
    </p>

    <div className="mb-6 flex-grow">
      <h4 className="text-xl font-semibold text-white mb-3 flex items-center"><Gamepad2 className="w-5 h-5 mr-2 text-purple-400" /> Heures de jeu :</h4>
      <ul className="text-gray-300 text-base space-y-1 pl-4 list-disc">
        <li>{hoursPerDay} par jour maximum</li>
        <li>= {totalHoursPerMonth} par mois</li>
        <li>Soit <span className="font-bold text-white">{hourlyCost}</span> (au lieu de 1.500FCFA!)</li>
        <li className="text-green-400 font-bold">Économie de {economyPercent} par heure ! 🔥</li>
      </ul>

      <h4 className="text-xl font-semibold text-white mt-6 mb-3 flex items-center"><CheckCircle2 className="w-5 h-5 mr-2 text-green-400" /> Services inclus :</h4>
      <ul className="text-gray-300 text-base space-y-1">
        {servicesIncluded.map((item, i) => (
          <li key={i} className="flex items-center">
            <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> {item}
          </li>
        ))}
      </ul>

      <h4 className="text-xl font-semibold text-white mt-6 mb-3 flex items-center"><Crown className="w-5 h-5 mr-2 text-yellow-400" /> Avantages VIP :</h4>
      <ul className="text-gray-300 text-base space-y-1">
        {vipAdvantages.map((item, i) => (
          <li key={i} className="flex items-center">
            <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> {item}
          </li>
        ))}
      </ul>

      <h4 className="text-xl font-semibold text-white mt-6 mb-3 flex items-center"><DollarSign className="w-5 h-5 mr-2 text-blue-400" /> Paiement :</h4>
      <ul className="text-gray-300 text-base space-y-1 pl-4 list-disc">
        {paymentDetails.map((item, i) => (
          <li key={i} className="flex items-start">
            {item}
          </li>
        ))}
      </ul>

      <h4 className="text-xl font-semibold text-white mt-6 mb-3 flex items-center"><CalendarDays className="w-5 h-5 mr-2 text-orange-400" /> Engagement :</h4>
      <ul className="text-gray-300 text-base space-y-1 pl-4 list-disc">
        {commitment.map((item, i) => (
          <li key={i} className="flex items-start">
            {item}
          </li>
        ))}
      </ul>

      <h4 className="text-xl font-semibold text-white mt-6 mb-3 flex items-center"><XCircle className="w-5 h-5 mr-2 text-red-400" /> Limite quotidienne :</h4>
      <ul className="text-gray-300 text-base space-y-1 pl-4 list-disc">
        {dailyLimit.map((item, i) => (
          <li key={i} className="flex items-start">
            {item}
          </li>
        ))}
      </ul>
    </div>

    <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 mt-auto">
      👑 SOUSCRIRE À {title.toUpperCase()}
    </button>
    <p className="text-sm text-gray-400 text-center mt-2">Engagement mensuel - Résiliable à tout moment</p>
  </div>
);

export default SubscriptionCard;