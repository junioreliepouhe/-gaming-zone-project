// E:\gaming-zone-project\src\components\tournois\TournamentTabs.tsx
import React, { Dispatch, SetStateAction } from 'react';

// INTERFACE CORRIGÉE
interface TournamentTabsProps {
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<string>>; // AJOUTÉ POUR L'ERREUR 2322
}

const TournamentTabs: React.FC<TournamentTabsProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'all', label: 'Tous' },
    { id: 'upcoming', label: 'À venir' },
    { id: 'live', label: 'En direct' },
    { id: 'finished', label: 'Terminés' },
  ];

  return (
    <div className="bg-gray-900 shadow-xl py-4 sticky top-[72px] md:top-[80px] z-40 border-b border-gray-800">
      <div className="container mx-auto px-4 flex justify-center space-x-4 md:space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              py-2 px-4 md:px-6 rounded-full text-lg font-semibold transition-all duration-300 ease-in-out
              ${activeTab === tab.id
                ? 'bg-yellow-500 text-gray-900 shadow-lg scale-105'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TournamentTabs;