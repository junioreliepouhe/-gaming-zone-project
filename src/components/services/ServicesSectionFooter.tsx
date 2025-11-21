// src/components/services/ServicesSectionFooter.tsx
'use client';

import React from 'react';
// IMPORTS CORRIGÉS : Ajout de Gamepad2, Headset et Info
import { MessageCircle, Phone, Mail, LayoutGrid, Clock, Gamepad2, Headset, Info } from 'lucide-react';

// Nous allons recevoir les serviceCounts des props pour rendre ce footer dynamique
interface ServicesSectionFooterProps {
  serviceCounts: { [key: string]: number };
}

const ServicesSectionFooter: React.FC<ServicesSectionFooterProps> = ({ serviceCounts }) => {
  const totalServices = serviceCounts['Tous'] || 0;
  const pcGamingServices = serviceCounts['PC Gaming'] || 0;
  const playStationServices = serviceCounts['PlayStation'] || 0;
  const xboxServices = serviceCounts['Xbox'] || 0;
  const vrServices = serviceCounts['VR'] || 0;
  const arcadeServices = serviceCounts['Arcade'] || 0;

  return (
    <section className="bg-gray-900 py-16 border-t border-gray-800 shadow-inner">
      <div className="container mx-auto px-6 text-center">
        {/* Titre du footer de section */}
        <h2 className="text-4xl font-extrabold text-white mb-10 leading-tight">
          Gaming.Zone : Votre Expérience de Jeu Ultime <span className="text-yellow-400">À Portée de Clic</span>
        </h2>

        {/* Résumé des services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700">
            <LayoutGrid className="w-12 h-12 text-purple-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Total Services</h3>
            <p className="text-yellow-400 text-5xl font-extrabold">{totalServices}</p>
            <p className="text-gray-400 mt-2">Postes et expériences disponibles</p>
          </div>
          <div className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700">
            {/* Gamepad2 maintenant importé */}
            <Gamepad2 className="w-12 h-12 text-pink-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">PC & Consoles</h3>
            <p className="text-yellow-400 text-5xl font-extrabold">{pcGamingServices + playStationServices + xboxServices}</p>
            <p className="text-gray-400 mt-2">Stations de jeu haute performance</p>
          </div>
          <div className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700">
            {/* Headset maintenant importé */}
            <Headset className="w-12 h-12 text-cyan-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">VR & Arcade</h3>
            <p className="text-yellow-400 text-5xl font-extrabold">{vrServices + arcadeServices}</p>
            <p className="text-gray-400 mt-2">Expériences immersives uniques</p>
          </div>
        </div>

        {/* Call to Action et liens d'aide */}
        <h3 className="text-3xl font-bold text-white mb-8">Besoin d&apos;aide ou de conseils ?</h3> {/* Corrigé ici */}
        <div className="flex flex-wrap justify-center gap-6">
          <button className="flex items-center bg-gradient-to-r from-green-500 to-lime-500 text-white text-xl font-bold py-4 px-8 rounded-full shadow-lg hover:from-green-600 hover:to-lime-600 transition-all duration-300 transform hover:scale-105">
            <MessageCircle className="w-6 h-6 mr-3" /> CHAT EN DIRECT
          </button>
          <button className="flex items-center bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xl font-bold py-4 px-8 rounded-full shadow-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105">
            <Phone className="w-6 h-6 mr-3" /> APPELER AU 01 23 45 67 89
          </button>
          <button className="flex items-center bg-gradient-to-r from-orange-500 to-red-500 text-white text-xl font-bold py-4 px-8 rounded-full shadow-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105">
            <Mail className="w-6 h-6 mr-3" /> NOUS ÉCRIRE UN EMAIL
          </button>
        </div>

        {/* Liens de navigation complémentaires */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-6">Explorez plus :</h3>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-xl font-medium">
            <a href="/booking/availability" className="text-gray-300 hover:text-yellow-400 transition-colors flex items-center">
              <Clock className="w-5 h-5 mr-2" /> Voir les disponibilités
            </a>
            <a href="/about" className="text-gray-300 hover:text-yellow-400 transition-colors flex items-center">
              {/* Info maintenant importé */}
              <Info className="w-5 h-5 mr-2" /> À propos de Gaming.Zone
            </a>
            <a href="/contact" className="text-gray-300 hover:text-yellow-400 transition-colors flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" /> Nous contacter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSectionFooter;