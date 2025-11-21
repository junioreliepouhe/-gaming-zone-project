'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu, X, Settings, Globe,
  Gamepad2, Info, Utensils, CalendarDays, ShoppingCart,
  UserCircle, LogIn
} from 'lucide-react';

interface HeaderProps {
  isLoggedIn?: boolean;
  onToggleLoginStatus?: () => void;
  onToggleCart?: () => void;
  cartItemCount?: number;
}

const Header: React.FC<HeaderProps> = ({
  isLoggedIn = false,
  onToggleLoginStatus = () => {},
  onToggleCart = () => {},
  cartItemCount = 0
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: '/services', label: 'SERVICES', icon: <Gamepad2 className="w-5 h-5" /> },
    { href: '/tarifs', label: 'TARIFS', icon: <Settings className="w-5 h-5" /> },
    { href: '/nous-trouver', label: 'NOUS TROUVER', icon: <Info className="w-5 h-5" /> },
    { href: '/restaurant', label: 'RESTAURANT', icon: <Utensils className="w-5 h-5" /> },
    { href: '/tournois', label: 'TOURNOIS', icon: <CalendarDays className="w-5 h-5" /> },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-80 backdrop-blur-sm shadow-lg">
      <div className="container mx-auto flex justify-between items-center h-[72px] md:h-[80px] px-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <video
            src="/videos/logo_animation.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-12 h-12 rounded-full object-cover border border-purple-500"
          />
          <span className="text-xl md:text-2xl font-extrabold tracking-tight text-white">
            <span className="text-purple-500">Gaming</span>.Zone
          </span>
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center space-x-6 font-semibold text-lg">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors ${
                  isActive
                    ? "text-purple-400 border-b-2 border-purple-400 pb-1"
                    : "text-gray-200 hover:text-purple-400"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions Desktop */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Panier */}
          <button
            onClick={onToggleCart}
            className="relative flex items-center px-3 py-1.5 bg-gray-700 text-white rounded-full hover:bg-gray-600 transition-colors text-sm font-medium"
          >
            <ShoppingCart className="w-4 h-4 mr-2" /> Panier
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs font-bold">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Connexion / Déconnexion */}
          <button
            onClick={onToggleLoginStatus}
            className={`flex items-center px-3 py-1.5 rounded-full text-sm font-semibold transition-colors ${
              isLoggedIn
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-green-600 hover:bg-green-700 text-white"
            }`}
          >
            {isLoggedIn ? (
              <>
                <UserCircle className="w-4 h-4 mr-2" /> Déconnexion
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4 mr-2" /> Connexion
              </>
            )}
          </button>

          {/* Inscription */}
          {!isLoggedIn && (
            <Link
              href="/register"
              className="px-4 py-1.5 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all text-sm font-semibold"
            >
              Inscription
            </Link>
          )}

          {/* Langue */}
          <button className="text-gray-400 hover:text-white transition-colors">
            <Globe className="w-6 h-6" />
          </button>
        </div>

        {/* Bouton Menu Mobile */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-900 bg-opacity-95 fixed inset-0 z-40 transition-all duration-300">
          <div className="flex justify-end p-4">
            <button
              className="p-2 rounded-full hover:bg-gray-700 transition-colors text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
          </div>
          <nav className="flex flex-col items-center space-y-6 text-xl mt-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center w-full max-w-xs justify-center px-3 py-2 rounded-md font-medium text-lg ${
                    isActive
                      ? "text-purple-400 border-b-2 border-purple-400"
                      : "text-gray-200 hover:text-purple-400 hover:bg-gray-800"
                  }`}
                >
                  {link.icon && <span className="mr-3">{link.icon}</span>}
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
