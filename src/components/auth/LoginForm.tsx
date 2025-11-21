// E:\gaming-zone-project\src\components\auth\LoginForm.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, FacebookAuthProvider } from 'firebase/auth';
import { FirebaseError } from 'firebase/app'; // <--- Correction ici
import { auth } from '@/lib/firebase';
import { FaGoogle, FaFacebookF } from 'react-icons/fa';

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/dashboard');
    } catch (err) { // Type 'err' est maintenant 'unknown' par défaut
      console.error("Erreur de connexion:", err);
      let errorMessage = "Une erreur est survenue lors de la connexion.";
      if (err instanceof FirebaseError) { // Vérifie si c'est une erreur Firebase
        switch (err.code) {
          case 'auth/invalid-email':
            errorMessage = "L'adresse email est invalide.";
            break;
          case 'auth/user-disabled':
            errorMessage = "Ce compte a été désactivé.";
            break;
          case 'auth/user-not-found':
          case 'auth/wrong-password':
            errorMessage = "Email ou mot de passe incorrect.";
            break;
          case 'auth/invalid-credential':
              errorMessage = "Identifiants invalides.";
              break;
          default:
            errorMessage = "Erreur de connexion. Veuillez réessayer.";
        }
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push('/dashboard');
    } catch (err) {
      console.error("Erreur de connexion Google:", err);
      if (err instanceof FirebaseError && err.code === 'auth/popup-closed-by-user') {
        setError("La fenêtre de connexion Google a été fermée.");
      } else {
        setError("Erreur de connexion avec Google.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFacebookSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const provider = new FacebookAuthProvider();
      await signInWithPopup(auth, provider);
      router.push('/dashboard');
    } catch (err) {
      console.error("Erreur de connexion Facebook:", err);
      if (err instanceof FirebaseError && err.code === 'auth/popup-closed-by-user') {
        setError("La fenêtre de connexion Facebook a été fermée.");
      } else {
        setError("Erreur de connexion avec Facebook.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md text-white border border-purple-700 animate-fade-in-up">
      <h2 className="text-3xl font-extrabold text-center mb-6 text-purple-400">🎮 CONNEXION GAMING.ZONE</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">📧 Email</label>
          <input
            type="email"
            id="email"
            className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
            placeholder="votre.email@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">🔒 Mot de passe</label>
          <input
            type="password"
            id="password"
            className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-500 rounded bg-gray-700"
              disabled={loading}
            />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">
              Se souvenir de moi
            </label>
          </div>
          <Link href="/forgot-password" className="text-sm text-purple-400 hover:text-purple-300"> {/* Lien vers la nouvelle page */}
            Mot de passe oublié ?
          </Link>
        </div>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-md transition-colors duration-300 flex items-center justify-center"
          disabled={loading}
        >
          {loading ? (
            <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            'SE CONNECTER'
          )}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-700"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-gray-800 text-gray-500">OU</span>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={handleGoogleSignIn}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-md transition-colors duration-300 flex items-center justify-center"
          disabled={loading}
        >
          <FaGoogle className="w-5 h-5 mr-3" /> Connexion avec Google
        </button>
        <button
          onClick={handleFacebookSignIn}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition-colors duration-300 flex items-center justify-center"
          disabled={loading}
        >
          <FaFacebookF className="w-5 h-5 mr-3" /> Connexion avec Facebook
        </button>
      </div>

      <p className="mt-6 text-center text-gray-300">
        Pas encore de compte ?{' '}
        <Link href="/register" className="font-medium text-purple-400 hover:text-purple-300">
          S&apos;inscrire
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;