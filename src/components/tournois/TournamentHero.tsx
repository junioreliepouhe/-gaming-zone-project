// src/components/tournois/TournamentHero.tsx
'use client';

import React, { useEffect } from 'react'; // Ajoute useEffect ici
import Image from 'next/image';
import { useSpring, animated } from '@react-spring/web';
import { useInView } from 'react-intersection-observer';

interface TournamentHeroProps {
  totalTournaments: number;
}

const TournamentHero: React.FC<TournamentHeroProps> = ({ totalTournaments }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const animatedCount = useSpring({
    from: { number: 0 },
    number: inView ? totalTournaments : 0,
    delay: 500,
    config: { mass: 1, tension: 20, friction: 10 },
  });

  // Pour l'effet parallax de fond
  // Note: Un vrai parallax scroll avec next/image peut nécessiter une implémentation JS
  // Je vais ajouter un useEffect ici pour simuler un petit effet via CSS variable.
  useEffect(() => {
    const handleScroll = () => {
      document.documentElement.style.setProperty('--scroll-y', `${window.scrollY * -0.2}px`); // Ajuste le facteur pour l'intensité
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <div className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
      <Image
        src="/images/banniere-tournois.jpg" // Assure-toi d'avoir cette image dans public/images/
        alt="Bannière Tournois Gaming.Zone"
        layout="fill"
        objectFit="cover"
        className="z-0 parallax-bg" // Appliquera l'effet défini dans globals.css
        priority // Charger l'image en priorité
      />
      {/* Overlay pour assombrir l'image et améliorer la lisibilité du texte */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10"></div>

      <div className="relative z-20 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 drop-shadow-lg">
          🏆 TOURNOIS E-SPORT GAMING.ZONE
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-6 max-w-2xl mx-auto">
          Participez aux compétitions e-sport de Yaoundé. Gagnez des prix, affrontez les meilleurs gamers !
        </p>
        <div ref={ref} className="inline-block">
          <animated.p className="text-3xl md:text-5xl font-bold bg-purple-600 px-6 py-3 rounded-full shadow-lg">
            <animated.span>{animatedCount.number.to(n => n.toFixed(0))}</animated.span>+ tournois organisés
          </animated.p>
        </div>
      </div>
    </div>
  );
};

export default TournamentHero;