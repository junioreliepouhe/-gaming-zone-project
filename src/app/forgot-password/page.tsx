// E:\gaming-zone-project\src\app\forgot-password\page.tsx
import React from 'react';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm'; // Nous allons le créer

export const metadata = {
  title: 'Mot de passe oublié - Gaming Zone',
  description: 'Réinitialisez votre mot de passe pour accéder à votre compte Gaming Zone.',
};

const ForgotPasswordPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <ForgotPasswordForm />
    </main>
  );
};

export default ForgotPasswordPage;