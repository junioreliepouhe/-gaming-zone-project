// E:\gaming-zone-project\src\components\auth\ForgotPasswordForm.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { FirebaseError } from 'firebase/app'; // Import FirebaseError

const ForgotPasswordForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setLoading(true);

    if (!email) {
      setError("Veuillez entrer votre adresse email.");
      setLoading(false);
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Un email de réinitialisation de mot de passe a été envoyé à votre adresse. Veuillez vérifier votre boîte de réception (et vos spams).");
      setEmail(''); // Clear the email field after sending
    } catch (err) {
      console.error("Erreur lors de l'envoi de l'email de réinitialisation:", err);
      let errorMessage = "Une erreur est survenue. Veuillez réessayer.";
      if (err instanceof FirebaseError) {
        switch (err.code) {
          case 'auth/invalid-email':
            errorMessage = "L'adresse email est invalide.";
            break;
          case 'auth/user-not-found':
            errorMessage = "Aucun compte n'est associé à cette adresse email."; // Pour des raisons de sécurité, on peut aussi dire "Si un compte existe..."
            break;
          default:
            errorMessage = "Erreur lors de l'envoi de l'email. Veuillez réessayer.";
        }
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md text-white border border-purple-700 animate-fade-in-up">
      <h2 className="text-3xl font-extrabold text-center mb-6 text-purple-400">Mot de passe oublié ?</h2>
      <p className="text-gray-300 text-center mb-6">
        Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
      </p>
      <form onSubmit={handleResetPassword} className="space-y-4">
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
        {message && <p className="text-green-500 text-sm text-center">{message}</p>}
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
            'ENVOYER LE LIEN DE RÉINITIALISATION'
          )}
        </button>
      </form>
      <p className="mt-6 text-center text-gray-300">
        <Link href="/login" className="font-medium text-purple-400 hover:text-purple-300">
          Retour à la connexion
        </Link>
      </p>
    </div>
  );
};

export default ForgotPasswordForm;