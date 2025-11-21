// E:\gaming-zone-project\src\app\nous-trouver\page.tsx
import React from 'react';
import HeaderLocation from '@/components/location/HeaderLocation'; // Celui-ci est créé
// --- DÉCOMMENTEZ CES LIGNES AU FUR ET À MESURE QUE VOUS CRÉEZ LES COMPOSANTS CORRESPONDANTS ---
// import GoogleMapSection from '@/components/location/GoogleMapSection'; 
// import ContactInfoSection from '@/components/location/ContactInfoSection'; 
// import QuickActionsSection from '@/components/location/QuickActionsSection'; 
// import PhotoGallerySection from '@/components/location/PhotoGallerySection'; 
// import HowToComeSection from '@/components/location/HowToComeSection'; 


export const metadata = {
  title: 'Nous Trouver - Gaming Zone | Adresse, Carte Google Maps & Contact',
  description: 'Localisez Gaming Zone à Yaoundé (Quartier Bastos). Trouvez notre adresse, les horaires, les contacts et obtenez des itinéraires détaillés via Google Maps.',
};

const NousTrouverPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-950 text-white pt-24 px-4 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        
        <HeaderLocation />
        {/* --- DÉCOMMENTEZ CES LIGNES AU FUR ET À MESURE QUE VOUS CRÉEZ LES COMPOSANTS CORRESPONDANTS --- */}
        {/* <GoogleMapSection /> */}
        {/* <ContactInfoSection /> */}
        {/* <QuickActionsSection /> */}
        {/* <PhotoGallerySection /> */}
        {/* <HowToComeSection /> */}

      </div>
    </main>
  );
};

export default NousTrouverPage;