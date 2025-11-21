// E:\gaming-zone-project\src\app\tournois\page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import TournamentCard from '@/components/tournaments/TournamentCard'; // CHEMIN CORRIGÉ
import TournamentTabs from '@/components/tournois/TournamentTabs';
import Footer from '@/components/layout/Footer';
import { MOCK_TOURNAMENTS } from '@/data/tournaments';
import { Tournament } from '@/types/tournament';
import { parseISO, differenceInDays, format } from 'date-fns'; // AJOUT DE 'format'
import { fr } from 'date-fns/locale'; // IMPORT CORRIGÉ POUR 'fr'

// Helper pour formater la date pour la carte du tournoi
const formatTournamentDate = (isoString: string): string => {
  const date = parseISO(isoString);
  return format(date, "EEEE d MMMM yyyy à H:mm", { locale: fr });
};

const calculateDaysLeft = (startDate: string): number => {
  const start = parseISO(startDate);
  const now = new Date();
  // Math.max pour éviter les valeurs négatives si la date est passée
  return Math.max(0, differenceInDays(start, now)); 
};

const TournoisPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [filteredTournaments, setFilteredTournaments] = useState<Tournament[]>([]);

  useEffect(() => {
    let filtered = MOCK_TOURNAMENTS;

    if (activeTab === 'upcoming') {
      // Filtrer les tournois à venir (status 'upcoming' et date de début dans le futur)
      filtered = MOCK_TOURNAMENTS.filter(t => t.status === 'upcoming' && parseISO(t.startDate) > new Date());
    } else if (activeTab === 'live') {
      filtered = MOCK_TOURNAMENTS.filter(t => t.status === 'live');
    } else if (activeTab === 'finished') {
      filtered = MOCK_TOURNAMENTS.filter(t => t.status === 'finished');
    }
    // Si 'all', affiche tous les tournois, y compris live et upcoming, mais pas finished
    else if (activeTab === 'all') {
      filtered = MOCK_TOURNAMENTS.filter(t => t.status !== 'finished');
    }
    
    setFilteredTournaments(filtered);
  }, [activeTab]);


  // Gestion du Parallax pour la bannière
  useEffect(() => {
    const handleScroll = () => {
      document.documentElement.style.setProperty('--scroll-y-tournois-page', `${window.scrollY * -0.15}px`);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header />
      <main>
        {/* Section Hero/Bannière pour la page Tournois */}
        <div
          className="relative h-[60vh] flex items-center justify-center text-center overflow-hidden"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("/images/tournois/banner-tournois.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: `center calc(50% + var(--scroll-y-tournois-page, 0px))`,
            backgroundAttachment: 'fixed', // Pour l'effet parallax
          }}
        >
          <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
          <div className="relative z-20 p-4">
            <h1 className="text-6xl font-extrabold mb-4 gradient-text">
              DÉCOUVREZ NOS TOURNOIS
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
              Affrontez les meilleurs, remportez des prix exceptionnels et vivez la passion du gaming.
            </p>
          </div>
        </div>

        <TournamentTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <section id="tournaments-list" className="container mx-auto px-4 py-12">
          <h2 className="text-4xl font-bold text-center mb-8 gradient-text">Tournois {
            activeTab === 'upcoming' ? 'à venir' : 
            activeTab === 'live' ? 'en direct' : 
            activeTab === 'finished' ? 'terminés' : 'disponibles'
          }</h2>
          {filteredTournaments.length === 0 ? (
            <p className="text-center text-xl text-gray-400">
              Aucun tournoi {activeTab === 'upcoming' ? 'à venir' : activeTab === 'live' ? 'en cours' : 'disponible'} pour l&apos;instant. Revenez bientôt !
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTournaments.map((tournament) => (
                <TournamentCard
                  key={tournament.id}
                  id={tournament.slug}
                  title={tournament.title}
                  subtitle={tournament.game.name}
                  description={tournament.description}
                  date={formatTournamentDate(tournament.startDate)}
                  game={tournament.game.name}
                  format={`${tournament.format.mode} - ${tournament.format.structure}`}
                  prizePool={`Total: ${tournament.prizePool.total.toLocaleString('fr-FR')} FCFA`}
                  daysLeft={calculateDaysLeft(tournament.startDate)}
                  progress={(tournament.participants.current / tournament.participants.max) * 100}
                  image={tournament.imageUrl}
                  platform={tournament.game.platform}
                  status={tournament.status}
                />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TournoisPage;