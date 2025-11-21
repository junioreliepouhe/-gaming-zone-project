// E:\gaming-zone-project\src\app\tournois\[slug]\page.tsx
import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link'; // Import de Link
import { MOCK_TOURNAMENTS } from '@/data/tournaments';
import { parseISO, format, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';
import { CalendarDays, Gamepad2, Trophy, Users, CheckCircle, Clock } from 'lucide-react';
import Footer from '@/components/layout/Footer'; // Import de Footer

// Fonction pour récupérer les détails d'un tournoi par son SLUG
async function getTournamentDetailsBySlug(slug: string) {
  return MOCK_TOURNAMENTS.find(t => t.slug === slug);
}

// Fonction pour générer les slugs (nécessaire pour Next.js App Router)
export async function generateStaticParams() {
    return MOCK_TOURNAMENTS.map(tournament => ({
        slug: tournament.slug,
    }));
}

// Génération des métadonnées dynamiques
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const tournament = await getTournamentDetailsBySlug(params.slug);

  if (!tournament) {
    return {
      title: 'Tournoi introuvable - Gaming.Zone',
      description: 'Le tournoi que vous recherchez n\'existe pas.',
    };
  }

  return {
    title: `${tournament.title} - Gaming.Zone`,
    description: tournament.description,
    keywords: `tournoi, ${tournament.game.name}, gaming, esports, ${tournament.game.platform}, ${tournament.title}, Yaoundé`,
  };
}

const TournamentDetailPage: React.FC<{ params: { slug: string } }> = async ({ params }) => {
  const tournament = await getTournamentDetailsBySlug(params.slug);

  if (!tournament) {
    notFound(); // Affiche la page 404 de Next.js
  }

  const progress = (tournament.participants.current / tournament.participants.max) * 100;
  const startDate = parseISO(tournament.startDate);
  const formattedDate = format(startDate, "EEEE d MMMM yyyy à H:mm", { locale: fr });
  
  // Utilisation de Math.max pour que daysLeft ne soit jamais négatif
  const daysLeft = Math.max(0, differenceInDays(startDate, new Date())); 

  return (
    <div className="min-h-screen bg-gray-950 text-white pt-20">
      {/* Tu devras utiliser ton composant Header ici, ou le wrapper dans un Layout */}
      {/* Pour l'instant, on laisse la structure pour la visibilité */}
      <header className="fixed top-0 left-0 w-full bg-gray-950 bg-opacity-80 backdrop-blur-sm z-50 shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-yellow-400">
            Gaming Zone
          </Link>
          <nav className="space-x-4">
            <Link href="/tournois" className="hover:text-yellow-400">Retour aux tournois</Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="bg-gray-900 rounded-lg shadow-xl overflow-hidden mb-8">
          <div className="relative h-64 md:h-96 w-full">
            <Image
              src={tournament.imageUrl}
              alt={tournament.title}
              fill
              style={{ objectFit: 'cover' }}
              className="brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent flex items-end p-8 z-10">
              <span className={`px-3 py-1 text-sm font-bold rounded-full mb-2 ${
                tournament.status === 'live' ? 'bg-red-600' : 
                tournament.status === 'upcoming' ? 'bg-green-600' : 'bg-gray-500'
              }`}>
                {tournament.status === 'live' ? 'EN DIRECT' : tournament.status === 'upcoming' ? 'À VENIR' : 'TERMINÉ'}
              </span>
              <h1 className="text-5xl font-extrabold text-white leading-tight w-full">
                {tournament.title}
              </h1>
            </div>
          </div>

          <div className="p-8 space-y-10">
            <p className="text-xl text-yellow-300 font-semibold">{tournament.description}</p>

            {/* AJOUT: Utilisation de daysLeft pour afficher les jours restants */}
            {tournament.status === 'upcoming' && daysLeft > 0 && (
                <div className="text-center bg-purple-900/50 p-4 rounded-lg mb-6 border border-purple-700 shadow-lg">
                    <p className="text-2xl font-extrabold text-yellow-300">
                        Début du tournoi dans <span className="text-3xl animate-pulse">{daysLeft}</span> jour{daysLeft > 1 ? 's' : ''} !
                    </p>
                </div>
            )}

            {/* Infos clés */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-gray-800 p-6 rounded-lg">
              <div className="flex flex-col items-start space-y-1">
                <CalendarDays className="w-6 h-6 text-yellow-400" />
                <p className="text-gray-400 text-sm">Date</p>
                <p className="text-lg font-medium">{formattedDate}</p>
              </div>
              <div className="flex flex-col items-start space-y-1">
                <Gamepad2 className="w-6 h-6 text-yellow-400" />
                <p className="text-gray-400 text-sm">Jeu & Plateforme</p>
                <p className="text-lg font-medium">{tournament.game.name} ({tournament.game.platform})</p>
              </div>
              <div className="flex flex-col items-start space-y-1">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <p className="text-gray-400 text-sm">Cashprize</p>
                <p className="text-lg font-medium">{tournament.prizePool.total.toLocaleString('fr-FR')} FCFA</p>
              </div>
              <div className="flex flex-col items-start space-y-1">
                <Users className="w-6 h-6 text-yellow-400" />
                <p className="text-gray-400 text-sm">Mode & Format</p>
                <p className="text-lg font-medium">{tournament.format.mode} / {tournament.format.structure}</p>
              </div>
            </div>

            {/* Participation et Inscription */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-inner">
              <h2 className="text-3xl font-bold text-yellow-400 mb-4">Statut & Inscription</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <p className="text-xl mb-2">
                        <Users className="inline w-5 h-5 mr-2 text-purple-400" />
                        Participants: <span className="font-bold">{tournament.participants.current} / {tournament.participants.max}</span> ({progress.toFixed(0)}% rempli)
                    </p>
                    <div className="w-full bg-gray-700 rounded-full h-4 mb-4">
                        <div
                            className="bg-purple-500 h-4 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <p className="text-lg text-gray-300">
                        <Clock className="inline w-5 h-5 mr-2 text-purple-400" />
                        Fin des inscriptions: {format(parseISO(tournament.registrationDeadline), "EEEE d MMMM yyyy à H:mm", { locale: fr })}
                    </p>
                    <p className="text-lg text-gray-300 mt-2">
                        <CheckCircle className="inline w-5 h-5 mr-2 text-purple-400" />
                        Frais d&apos;inscription: <span className="font-bold">{tournament.registrationFee.toLocaleString('fr-FR')} FCFA</span> {tournament.participants.type === 'team' ? 'par équipe' : ''}
                    </p>
                </div>
                
                {tournament.status === 'upcoming' && (
                    <div className="flex items-center justify-center">
                        <button className="bg-yellow-400 text-gray-900 px-10 py-4 rounded-full text-xl font-bold hover:bg-yellow-300 transition-colors shadow-lg transform hover:scale-105">
                            S&apos;inscrire Maintenant
                        </button>
                    </div>
                )}
                {tournament.status === 'live' && (
                    <div className="flex flex-col items-center justify-center">
                        <p className="text-2xl text-red-500 font-extrabold mb-2">EN DIRECT</p>
                        <Link href={tournament.liveStreamUrl || '#'} target="_blank" className="bg-red-600 text-white px-8 py-3 rounded-full text-xl font-bold hover:bg-red-700 transition-colors shadow-lg">
                            Regarder le Stream ({tournament.viewers || 0} spectateurs)
                        </Link>
                    </div>
                )}
                {tournament.status === 'finished' && (
                    <div className="flex flex-col items-center justify-center text-center">
                        <Trophy className="w-10 h-10 text-yellow-400 mb-2" />
                        <p className="text-2xl font-extrabold text-yellow-400">TOURNOI TERMINÉ</p>
                        <p className="text-xl text-gray-300 mt-1">Vainqueur: <span className="text-yellow-400 font-bold">{tournament.result?.winnerName || 'N/A'}</span></p>
                    </div>
                )}
              </div>
            </div>


            {/* Détails du Format */}
            <div className="bg-gray-800 p-6 rounded-lg space-y-4">
              <h2 className="text-3xl font-bold text-purple-400 mb-4">Format du Tournoi</h2>
              <ul className="list-disc list-inside space-y-2 text-lg">
                <li><span className="font-bold">Mode:</span> {tournament.format.mode}</li>
                <li><span className="font-bold">Structure:</span> {tournament.format.structure}</li>
                <li><span className="font-bold">Durée des Matchs:</span> {tournament.format.matchDuration}</li>
                <li><span className="font-bold">Rounds:</span> {tournament.format.rounds}</li>
                <li><span className="font-bold">Niveau Requis:</span> {tournament.requiredLevel}</li>
                <li><span className="font-bold">Localisation:</span> {tournament.location === 'onsite' ? 'Sur place (Gaming.Zone)' : 'En ligne'}</li>
              </ul>
            </div>

            {/* Règles */}
            <div className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-3xl font-bold text-purple-400 mb-4">Règles et Règlements</h2>
              <ul className="list-disc list-inside space-y-2 text-lg">
                {tournament.rules.map((rule) => (
                  <li key={rule.id}>{rule.description}</li>
                ))}
              </ul>
            </div>

            {/* Récompenses */}
            <div className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-3xl font-bold text-purple-400 mb-4">Répartition des Prix ({tournament.prizePool.total.toLocaleString('fr-FR')} FCFA)</h2>
              <ul className="list-disc list-inside space-y-2 text-lg">
                {tournament.prizePool.prizes.map((prize) => (
                  <li key={prize.rank}>
                    <span className="font-bold text-yellow-400">{prize.rank} :</span> {prize.amount.toLocaleString('fr-FR')} FCFA ({prize.description})
                  </li>
                ))}
              </ul>
            </div>

            {/* Infos Contact */}
            <div className="text-center pt-4 border-t border-gray-700">
                <p className="text-lg text-gray-400">Organisateur: {tournament.organizer}</p>
                <p className="text-lg text-gray-400">Contact: <a href={`mailto:${tournament.contactEmail}`} className="text-yellow-400 hover:underline">{tournament.contactEmail}</a></p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TournamentDetailPage;