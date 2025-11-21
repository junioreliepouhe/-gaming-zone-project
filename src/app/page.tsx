// src/app/page.tsx
import Header from '@/components/layout/Header';
import HeroSection from '@/components/home/HeroSection';
import VideoSection from '@/components/home/VideoSection';
import GallerySection from '@/components/home/GallerySection';
import ReviewsSection from '@/components/home/ReviewsSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import Footer from '@/components/layout/Footer'; // Importation du nouveau composant

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header />
      <main>
        <HeroSection />
        <VideoSection />
        <GallerySection />
        <ReviewsSection />
        <FeaturesSection />
      </main>
      <Footer /> {/* Ajout du Footer à la fin de la page */}
    </div>
  );
}