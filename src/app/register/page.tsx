// E:\gaming-zone-project\src\app\register\page.tsx
import React from 'react';
import RegisterForm from '@/components/auth/RegisterForm'; // Nous allons le créer

export const metadata = {
  title: 'Inscription - Gaming Zone',
  description: 'Créez un compte Gaming Zone pour profiter de tous nos services gaming premium.',
};

const RegisterPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <RegisterForm />
    </main>
  );
};

export default RegisterPage;