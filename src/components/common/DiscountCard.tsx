// E:\gaming-zone-project\src\components\common\DiscountCard.tsx
import React from 'react';
import Link from 'next/link';
import { Info } from 'lucide-react';

interface DiscountCardProps {
  title: string;
  icon: React.ReactNode;
  discount: string;
  conditions: string[];
  example?: string;
  callToAction: string;
  actionLink: string;
  notes?: string[];
}

const DiscountCard: React.FC<DiscountCardProps> = ({
  title, icon, discount, conditions, example, callToAction, actionLink, notes
}) => (
  <div className="bg-gray-800 rounded-lg p-6 shadow-xl border border-purple-700 flex flex-col h-full animate-slide-up">
    <h3 className="text-2xl font-bold text-purple-400 mb-3 flex items-center">
      {icon} <span className="ml-3">{title}</span>
    </h3>
    <p className="text-3xl font-extrabold text-green-400 mb-4">{discount}</p>

    <div className="mb-6 flex-grow">
      <h4 className="text-xl font-semibold text-white mb-3 flex items-center"><Info className="w-5 h-5 mr-2 text-blue-400" /> Conditions :</h4>
      <ul className="text-gray-300 text-base space-y-1 pl-4 list-disc">
        {conditions.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      {example && <p className="text-gray-300 mt-4 italic">{example}</p>}
      {notes && notes.length > 0 && (
        <div className="mt-4 text-red-400 text-sm italic">
          {notes.map((note, i) => <p key={i}>⚠️ {note}</p>)}
        </div>
      )}
    </div>

    <Link href={actionLink} className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full text-center transition-colors duration-300 mt-auto">
      {callToAction}
    </Link>
  </div>
);

export default DiscountCard;