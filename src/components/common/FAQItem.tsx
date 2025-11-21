// E:\gaming-zone-project\src\components\common\FAQItem.tsx
'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  // Nous utilisons useState pour gérer l'ouverture/fermeture (interactivité simple)
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-700 py-4">
      <button
        className="flex justify-between items-center w-full text-lg font-semibold text-gray-200 hover:text-purple-400 transition-colors duration-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{question}</span>
        {isOpen ? <ChevronUp className="w-6 h-6 text-purple-400" /> : <ChevronDown className="w-6 h-6 text-gray-400" />}
      </button>
      {/* Animation d'ouverture simple */}
      {isOpen && (
        <p className="mt-3 text-gray-300 leading-relaxed animate-fade-in">{answer}</p>
      )}
    </div>
  );
};

export default FAQItem;