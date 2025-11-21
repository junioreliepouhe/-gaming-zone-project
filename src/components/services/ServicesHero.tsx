// src/components/services/ServicesHero.tsx
import React from 'react';

const ServicesHero = () => {
  return (
    <section className="relative h-[400px] md:h-[500px] w-full flex items-center justify-center text-center text-white overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: "url('/images/services-hero-bg.jpg')" }} // Image d'arrière-plan pour cette section
    >
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black opacity-70 z-10"></div>

      {/* Contenu Hero */}
      <div className="relative z-20 p-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-lg animate-fade-in-up">
          🎮 NOS SERVICES GAMING PREMIUM
        </h1>
        <p className="mt-4 md:mt-6 text-xl md:text-2xl font-medium text-gray-200 animate-fade-in-up delay-100">
          Découvrez nos équipements haute performance pour une expérience gaming inoubliable
        </p>
      </div>
    </section>
  );
};

export default ServicesHero;