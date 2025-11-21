// E:\gaming-zone-project\src\components\tarifs\HeaderSection.tsx
import React from 'react';
import Link from 'next/link';
import { DollarSign, Gift, Crown, GraduationCap, Calculator, Info } from 'lucide-react';

const HeaderSection: React.FC = () => {
  return (
    <section className="text-center mb-20 relative overflow-hidden h-[60vh] flex items-center justify-center">
      {/* Conteneur pour la vidéo de fond */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          // --- MODIFICATION ICI : Augmente l'opacité de la vidéo ---
          className="w-full h-full object-cover opacity-40" // Opacité augmentée à 40%
        >
          <source src="/videos/gaming-background.mp4" type="video/mp4" />
          Votre navigateur ne supporte pas la balise vidéo.
        </video>
        {/* Overlay sombre pour améliorer la lisibilité du texte si la vidéo est claire */}
        {/* --- MODIFICATION ICI : Réduit l'opacité de l'overlay --- */}
        <div className="absolute inset-0 bg-black opacity-20"></div> {/* Opacité réduite à 20% */}
      </div>
      
      <div className="relative z-10">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 animate-fade-in" style={{
          background: 'linear-gradient(45deg, #a78bfa, #f472b6)', // Gradient violet-rose
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          💰 NOS TARIFS TRANSPARENTS
        </h1>
        <p className="text-2xl text-gray-300 mb-8 max-w-4xl mx-auto animate-fade-in delay-100">
          Des prix justes pour une expérience premium. Choisissez la formule qui vous convient.
        </p>

        {/* Menu à ancres (pourrait être des liens smooth scroll en JS) */}
        <div className="flex flex-wrap justify-center gap-4 text-lg font-semibold animate-fade-in delay-200">
          <Link href="#tarifs-horaires" className="px-5 py-2 bg-gray-700 hover:bg-purple-600 transition-colors duration-300 rounded-full flex items-center">
            <DollarSign className="w-5 h-5 mr-2" /> Tarifs Horaires
          </Link>
          <Link href="#forfaits-heures" className="px-5 py-2 bg-gray-700 hover:bg-purple-600 transition-colors duration-300 rounded-full flex items-center">
            <Gift className="w-5 h-5 mr-2" /> Forfaits
          </Link>
          <Link href="#abonnements-vip" className="px-5 py-2 bg-gray-700 hover:bg-purple-600 transition-colors duration-300 rounded-full flex items-center">
            <Crown className="w-5 h-5 mr-2" /> Abonnements
          </Link>
          <Link href="#reductions" className="px-5 py-2 bg-gray-700 hover:bg-purple-600 transition-colors duration-300 rounded-full flex items-center">
            <GraduationCap className="w-5 h-5 mr-2" /> Réductions
          </Link>
          <Link href="#calculateur" className="px-5 py-2 bg-gray-700 hover:bg-purple-600 transition-colors duration-300 rounded-full flex items-center">
            <Calculator className="w-5 h-5 mr-2" /> Calculateur
          </Link>
          <Link href="#faq" className="px-5 py-2 bg-gray-700 hover:bg-purple-600 transition-colors duration-300 rounded-full flex items-center">
            <Info className="w-5 h-5 mr-2" /> FAQ
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeaderSection;