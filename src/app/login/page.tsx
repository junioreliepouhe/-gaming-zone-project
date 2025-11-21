// E:\gaming-zone-project\src\app\login\page.tsx
import React from 'react';
import LoginForm from '@/components/auth/LoginForm'; // Nous allons le créer

export const metadata = {
  title: 'Connexion - Gaming Zone',
  description: 'Connectez-vous à votre compte Gaming Zone pour accéder à vos réservations, commandes et profils.',
};

const LoginPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <LoginForm />
    </main>
  );
};

export default LoginPage;