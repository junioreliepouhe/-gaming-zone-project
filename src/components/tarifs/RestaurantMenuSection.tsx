// E:\gaming-zone-project\src\components\tarifs\RestaurantMenuSection.tsx
import React from 'react';
import { Utensils, Pizza, Coffee, Beer } from 'lucide-react'; // Icônes pour le titre et les catégories

const RestaurantMenuSection: React.FC = () => {
  const menuItems = {
    pizzas: [
      { name: "Margherita", price: "7.000 FCFA", description: "Tomate, mozzarella, basilic frais." },
      { name: "Reine", price: "9.000 FCFA", description: "Tomate, mozzarella, jambon, champignons." },
      { name: "Calzone (pliée)", price: "9.500 FCFA", description: "Jambon, fromage, œuf. (à la commande uniquement)" },
      { name: "Végétarienne", price: "8.500 FCFA", description: "Tomate, mozzarella, légumes de saison grillés." },
      { name: "Chicken Curry", price: "10.000 FCFA", description: "Base crème, poulet mariné au curry, oignons, poivrons." },
      { name: "4 Fromages", price: "9.500 FCFA", description: "Mozzarella, chèvre, emmental, gorgonzola." },
      { name: "Personnalisée", price: "À partir de 10.000 FCFA", description: "Choisissez 3 ingrédients + 1.500 FCFA/ingrédient sup." },
    ],
    snacks: [
      { name: "Frites (grande portion)", price: "2.000 FCFA", description: "Servies avec ketchup et mayonnaise." },
      { name: "Chicken Wings (6 pièces)", price: "4.000 FCFA", description: "Ailes de poulet marinées, sauce barbecue." },
      { name: "Nachos au fromage", price: "3.500 FCFA", description: "Chips de maïs, cheddar fondu, jalapeños." },
      { name: "Hot-dog US", price: "2.500 FCFA", description: "Saucisse fumée, oignons frits, moutarde, ketchup." },
    ],
    boissons: [
      // La description est maintenant optionnelle, donc pas besoin de l'ajouter partout si elle n'est pas pertinente
      { name: "Sodas (Coca, Fanta, Sprite)", price: "1.000 FCFA" },
      { name: "Jus de fruits frais (Orange, Ananas)", price: "1.500 FCFA" },
      { name: "Eau minérale", price: "500 FCFA" },
      { name: "Café", price: "1.000 FCFA" },
      { name: "Thé Glacé", price: "1.200 FCFA" },
      { name: "Boissons énergisantes (Red Bull)", price: "2.000 FCFA" },
    ],
    alcool: [
      { name: "Bières locales (33cl)", price: "1.500 FCFA", description: "Brasseries nationales." },
      { name: "Bières importées (33cl)", price: "2.500 FCFA", description: "Heineken, Guinness, etc." },
      { name: "Cocktails Gaming (Sans alcool)", price: "3.000 FCFA", description: "Créations uniques aux couleurs des jeux." },
    ]
  };

  // Modifié : la propriété description est maintenant optionnelle
  const MenuItem: React.FC<{ item: { name: string; price: string; description?: string } }> = ({ item }) => (
    <div className="flex justify-between items-start border-b border-gray-700 pb-3 mb-3 last:border-b-0 last:pb-0 last:mb-0">
      <div>
        <h4 className="text-xl font-semibold text-gray-100">{item.name}</h4>
        {item.description && <p className="text-gray-400 text-sm italic mt-1">{item.description}</p>}
      </div>
      <span className="text-purple-400 font-bold text-xl">{item.price}</span>
    </div>
  );

  // Modifié : la propriété description est maintenant optionnelle dans le type d'item
  const MenuCategory: React.FC<{ title: string; icon: React.ReactNode; items: { name: string; price: string; description?: string }[] }> = ({ title, icon, items }) => (
    <div className="bg-gray-800 rounded-lg p-6 shadow-xl border border-purple-700 animate-slide-up">
      <h3 className="text-3xl font-bold text-white mb-6 flex items-center justify-center">
        {icon} <span className="ml-3">{title}</span>
      </h3>
      <div className="space-y-4">
        {items.map((item, index) => (
          <MenuItem key={index} item={item} />
        ))}
      </div>
    </div>
  );

  return (
    <section id="restaurant" className="mb-20 pt-16 -mt-16">
      <h2 className="text-5xl font-extrabold text-center text-purple-500 mb-12 animate-fade-in flex items-center justify-center">
        <Utensils className="w-12 h-12 mr-4 text-purple-400" /> Menu Restaurant Gaming Café
      </h2>
      <p className="text-xl text-center text-gray-300 mb-10 max-w-3xl mx-auto">
        Faites une pause gourmande entre deux parties avec nos délicieuses options.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <MenuCategory title="Pizzas" icon={<Pizza className="w-8 h-8 text-orange-400" />} items={menuItems.pizzas} />
        <MenuCategory title="Snacks" icon={<Utensils className="w-8 h-8 text-yellow-400" />} items={menuItems.snacks} />
        <MenuCategory title="Boissons Non-Alcoolisées" icon={<Coffee className="w-8 h-8 text-blue-400" />} items={menuItems.boissons} />
        <MenuCategory title="Boissons Alcoolisées" icon={<Beer className="w-8 h-8 text-red-400" />} items={menuItems.alcool} />
      </div>

      <div className="mt-16 text-center">
        <p className="text-gray-400 text-lg">
          Les abonnés Silver et Gold bénéficient de réductions exclusives sur le menu \!
        </p>
        <button className="mt-8 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300">
          🍔 VOIR LE MENU DÉTAILLÉ (PDF)
        </button>
      </div>
    </section>
  );
};

export default RestaurantMenuSection;