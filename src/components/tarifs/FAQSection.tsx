// E:\gaming-zone-project\src\components\tarifs\FAQSection.tsx
import React from 'react';
import FAQItem from '../common/FAQItem'; // Importe le composant d'accordéon commun
import { Info } from 'lucide-react';

const faqData = [
  {
    question: "Dois-je créer un compte pour jouer à l'heure ?",
    answer: "Oui, la création d'un compte gratuit est obligatoire. Cela nous permet d'assurer un suivi précis de vos sessions, de gérer les forfaits d'heures et les abonnements, et d'assurer la sécurité et l'équité des services. Votre temps de jeu est facturé à la minute, mais avec un minimum d'une heure. Ce compte vous donne aussi accès à notre programme de fidélité."
  },
  {
    question: "Comment fonctionnent les forfaits d'heures (packages) ?",
    answer: "Les forfaits sont des blocs d'heures prépayées (10h, 20h, 50h) que vous achetez à un tarif réduit. Elles sont créditées sur votre compte et décomptées automatiquement à la minute à chaque session. Ils sont valables sur toutes nos machines (PC, Consoles) mais certaines activités comme la VR peuvent compter double (voir détails du forfait)."
  },
  {
    question: "Puis-je utiliser mon forfait sur différentes machines ?",
    answer: "Oui, les forfaits sont valables sur toutes les machines (PC, PS5, Xbox, Arcade). Seule la VR peut avoir une consommation d'heures ajustée pour refléter son coût plus élevé."
  },
  {
    question: "Les abonnements VIP (Bronze, Silver, Gold) sont-ils avec ou sans engagement ?",
    answer: "Nos abonnements sont sans engagement. Vous payez un mois à l'avance et vous pouvez résilier à tout moment avant la prochaine date de prélèvement. L'accès reste valable jusqu'à la fin de la période payée."
  },
  {
    question: "Proposez-vous des tarifs spéciaux pour les tournois ?",
    answer: "Oui, les frais d'inscription aux tournois sont distincts des heures de jeu. Cependant, nos abonnés Silver et Gold bénéficient de réductions substantielles (jusqu'à -50%) sur ces frais d'inscription."
  },
  {
    question: "Quels modes de paiement acceptez-vous ?",
    answer: "Nous acceptons les paiements en espèces, par carte bancaire, et via des solutions mobiles locales comme Orange Money et MTN Mobile Money. Le paiement des forfaits et abonnements en ligne est sécurisé par CinetPay."
  }
];

const FAQSection: React.FC = () => {
  return (
    <section id="faq" className="mb-20 pt-16 -mt-16">
      <h2 className="text-5xl font-extrabold text-center text-purple-500 mb-12 animate-fade-in flex items-center justify-center">
        <Info className="w-12 h-12 mr-4 text-purple-400" /> Questions Fréquentes sur les Tarifs
      </h2>

      <div className="max-w-4xl mx-auto bg-gray-800 rounded-lg p-6 shadow-xl border border-purple-700">
        {faqData.map((item, index) => (
          <FAQItem key={index} question={item.question} answer={item.answer} />
        ))}
      </div>
    </section>
  );
};

export default FAQSection;