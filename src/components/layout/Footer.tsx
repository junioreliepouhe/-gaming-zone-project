// src/components/layout/Footer.tsx
import React from 'react';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-gray-300 py-10 border-t-4 border-yellow-400">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Colonne 1: À propos de Gaming.Zone */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">GAMING.ZONE</h3>
          <p className="text-sm leading-relaxed">
            L&apos;expérience gaming ultime à Yaoundé. PC haut de gamme, consoles next-gen, VR, arcade et restaurant intégré.
            Venez vivre des moments inoubliables.
          </p>
        </div>

        {/* Colonne 2: Liens Rapides */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Liens Rapides</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Accueil</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Nos Services</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Galerie</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Réservation</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Colonne 3: Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contactez-nous</h3>
          <ul className="space-y-2">
            <li className="flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-yellow-400" />
              <span>Bastos, Avenue Kennedy, Yaoundé</span>
            </li>
            <li className="flex items-center">
              <Phone className="w-5 h-5 mr-2 text-yellow-400" />
              <a href="tel:+237699999999" className="hover:text-yellow-400 transition-colors">+237 699 99 99 99</a>
            </li>
            <li className="flex items-center">
              <Mail className="w-5 h-5 mr-2 text-yellow-400" />
              <a href="mailto:contact@gaming.zone" className="hover:text-yellow-400 transition-colors">contact@gaming.zone</a>
            </li>
          </ul>
        </div>

        {/* Colonne 4: Suivez-nous */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Suivez-nous</h3>
          <div className="flex space-x-4">
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
              <Facebook className="w-7 h-7" />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
              <Instagram className="w-7 h-7" />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
              <Youtube className="w-7 h-7" />
            </a>
          </div>
        </div>
      </div>

      {/* Droits d'auteur */}
      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
        &copy; {currentYear} GAMING.ZONE. Tous droits réservés.
      </div>
    </footer>
  );
};

export default Footer;