// E:\gaming-zone-project\src\components\tarifs\CalculatorSection.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Calculator, Play, Clock, Users, DollarSign } from 'lucide-react';

// Données simplifiées pour le calcul (ces données pourraient venir d'une API ou d'un fichier de config)
const hourlyRates = {
  pc: 1500,
  ps5: 1200,
  xbox: 1200,
  vr: 2800, // Prix 1h VR
  arcade: 500,
};

const CalculatorSection: React.FC = () => {
  const [service, setService] = useState('pc');
  const [hours, setHours] = useState(1);
  const [players, setPlayers] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [finalPrice, setFinalPrice] = useState(0);

  useEffect(() => {
    let basePrice = hourlyRates[service as keyof typeof hourlyRates] * hours;
    let currentDiscount = 0;

    // Logique de réduction (simplifiée pour l'exemple)
    if (hours >= 3 && service === 'pc') {
      currentDiscount = 500 * (Math.floor(hours / 3)); // Ex: 3h = -500, 6h = -1000
    } else if (hours >= 2 && (service === 'ps5' || service === 'xbox' || service === 'arcade')) {
      currentDiscount = 100 * (Math.floor(hours / 2));
    }
    // Ajoutez d'autres logiques de réduction si nécessaire

    // Calcul pour la VR où 1h VR = 2h de forfait (ici on simule un prix par heure de VR)
    if (service === 'vr') {
        basePrice = hourlyRates.vr * hours; // On utilise le tarif VR fixe
    }

    // Réduction pour les groupes (très simplifié)
    if (players >= 5) {
        currentDiscount += basePrice * 0.15; // 15% de réduction pour les groupes
    }


    const calculatedPrice = basePrice - currentDiscount;
    setTotalPrice(basePrice);
    setDiscount(currentDiscount);
    setFinalPrice(Math.max(0, calculatedPrice)); // Le prix ne peut pas être négatif
  }, [service, hours, players]);

  return (
    <section id="calculateur" className="mb-20 pt-16 -mt-16 bg-gray-900 rounded-xl p-10 shadow-2xl border border-purple-800">
      <h2 className="text-5xl font-extrabold text-center text-purple-500 mb-12 animate-fade-in flex items-center justify-center">
        <Calculator className="w-12 h-12 mr-4 text-purple-400" /> Calculateur de Prix
      </h2>
      <p className="text-xl text-center text-gray-300 mb-10 max-w-3xl mx-auto">
        Estimez le coût de votre session de jeu. Les abonnements et forfaits offrent des prix encore meilleurs !
      </p>

      <div className="max-w-3xl mx-auto bg-gray-800 p-8 rounded-lg shadow-inner border border-gray-700">
        <div className="mb-8">
          <label htmlFor="service-select" className="text-gray-300 text-lg font-semibold mb-3 flex items-center">
            <Play className="w-5 h-5 mr-2 text-green-400" /> Choisir un service :
          </label>
          <select
            id="service-select"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="pc">PC Gaming RTX 4080</option>
            <option value="ps5">PS5 Gaming</option>
            <option value="xbox">Xbox Series X</option>
            <option value="vr">VR Meta Quest 3</option>
            <option value="arcade">Arcade Rétro</option>
          </select>
        </div>

        <div className="mb-8">
          <label htmlFor="hours-input" className="text-gray-300 text-lg font-semibold mb-3 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-blue-400" /> Durée de la session (heures) :
          </label>
          <input
            type="number"
            id="hours-input"
            value={hours}
            onChange={(e) => setHours(Math.max(1, parseInt(e.target.value) || 1))}
            min="1"
            max="12"
            className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="mb-8">
          <label htmlFor="players-input" className="text-gray-300 text-lg font-semibold mb-3 flex items-center">
            <Users className="w-5 h-5 mr-2 text-yellow-400" /> Nombre de joueurs :
          </label>
          <input
            type="number"
            id="players-input"
            value={players}
            onChange={(e) => setPlayers(Math.max(1, parseInt(e.target.value) || 1))}
            min="1"
            max="20"
            className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="mt-10 p-6 bg-gray-900 rounded-lg border border-purple-700 text-center">
          <h3 className="text-3xl font-extrabold text-white mb-4 flex items-center justify-center">
            <DollarSign className="w-8 h-8 mr-3 text-green-400" /> Prix Estimé
          </h3>
          <p className="text-2xl text-gray-300 mb-2">Prix de base : <span className="font-bold text-white">{totalPrice.toLocaleString()} FCFA</span></p>
          {discount > 0 && (
            <p className="text-2xl text-green-400 mb-2">Réduction appliquée : <span className="font-bold">-{discount.toLocaleString()} FCFA</span></p>
          )}
          <p className="text-4xl font-extrabold text-purple-400 mt-6">
            Total : <span className="text-white">{finalPrice.toLocaleString()} FCFA</span>
          </p>
          <p className="text-sm text-gray-500 mt-4">
            * Estimation. Les prix peuvent varier avec les promotions en cours.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CalculatorSection;