// E:\gaming-zone-project\src\app\layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Header from '@/components/layout/Header'; 
import Footer from '@/components/layout/Footer'; 
import Script from 'next/script'; // Importe le composant Script de Next.js

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gaming Zone - Votre centre de jeu ultime au Cameroun",
  description: "Découvrez la meilleure expérience de jeu sur PC, PS5, Xbox et VR au Cameroun. Tournois, communauté, et fun garanti !",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`} 
      >
        <Header />
        <div className="min-h-[calc(100vh-4rem-12rem)]">
          {children}
        </div>
        <Footer />

        {/* --- Ajout du script Google Maps ici --- */}
        <Script
          src={`https://maps.googleapis.com/maps/api/js?key=VOTRE_CLE_API_GOOGLE_MAPS&libraries=geometry,places&callback=initMap`}
          strategy="afterInteractive" // Charge le script après que le premier rendu interactif de la page soit effectué
          async
          defer
        />
        {/* Assurez-vous de remplacer 'VOTRE_CLE_API_GOOGLE_MAPS' par votre vraie clé API */}
        {/* La fonction 'initMap' sera définie dans notre composant de carte plus tard */}
      </body>
    </html>
  );
}