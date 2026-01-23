import { Sprout, Repeat, Droplets, Sun, Bug, Leaf, BookOpen, Calendar } from "lucide-react";
import { useState } from "react";

const Technique = () => {
  const [activeTab, setActiveTab] = useState("rotation");

  const rotationCrops = [
    {
      year: "Année 1",
      crop: "Légumineuses",
      icon: "🫘",
      benefit: "Fixent l'azote dans le sol",
      examples: "Haricots, pois, lentilles"
    },
    {
      year: "Année 2",
      crop: "Céréales",
      icon: "🌾",
      benefit: "Consomment l'azote fixé",
      examples: "Blé, maïs, avoine"
    },
    {
      year: "Année 3",
      crop: "Racines",
      icon: "🥕",
      benefit: "Ameublissent le sol",
      examples: "Carottes, betteraves, pommes de terre"
    },
    {
      year: "Année 4",
      crop: "Cultures Vertes",
      icon: "🥬",
      benefit: "Enrichissent en matière organique",
      examples: "Laitue, épinards, choux"
    }
  ];

  const irrigationTips = [
    {
      title: "Irrigation Goutte-à-Goutte",
      icon: <Droplets className="w-8 h-8" />,
      desc: "Économise jusqu'à 60% d'eau",
      details: "Idéal pour les cultures maraîchères et fruitières"
    },
    {
      title: "Arrosage le Matin",
      icon: <Sun className="w-8 h-8" />,
      desc: "Meilleure absorption",
      details: "Évite l'évaporation excessive"
    },
    {
      title: "Paillage",
      icon: <Leaf className="w-8 h-8" />,
      desc: "Conserve l'humidité",
      details: "Réduit les besoins en eau de 30%"
    }
  ];

  const pestControl = [
    {
      method: "Lutte Biologique",
      icon: "🐞",
      desc: "Utiliser des prédateurs naturels (coccinelles contre pucerons)",
      eco: "100% Écologique"
    },
    {
      method: "Plantes Compagnes",
      icon: "🌻",
      desc: "Associer des plantes qui se protègent mutuellement",
      eco: "Naturel"
    },
    {
      method: "Rotation des Cultures",
      icon: "🔄",
      desc: "Empêche l'installation durable des parasites",
      eco: "Préventif"
    },
    {
      method: "Neem & Savon",
      icon: "🧴",
      desc: "Traitements naturels peu toxiques",
      eco: "Organique"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-emerald-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <BookOpen className="w-4 h-4 inline mr-2" />
            Conseils Agricoles
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Techniques d'Agriculture Durable
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Optimisez vos rendements avec des pratiques agricoles éprouvées
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <button
            onClick={() => setActiveTab("rotation")}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === "rotation"
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            <Repeat className="w-5 h-5 inline mr-2" />
            Rotation des Cultures
          </button>
          <button
            onClick={() => setActiveTab("irrigation")}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === "irrigation"
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            <Droplets className="w-5 h-5 inline mr-2" />
            Irrigation
          </button>
          <button
            onClick={() => setActiveTab("pest")}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === "pest"
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            <Bug className="w-5 h-5 inline mr-2" />
            Lutte Antiparasitaire
          </button>
        </div>

        {/* Rotation des Cultures */}
        {activeTab === "rotation" && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="flex items-start gap-4 mb-8">
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-xl">
                  <Repeat className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Rotation des Cultures</h2>
                  <p className="text-gray-600 text-lg">
                    La rotation des cultures permet de maintenir la fertilité du sol et de réduire les maladies
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {rotationCrops.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200 hover:border-green-400 transition-all duration-300"
                  >
                    <div className="text-center mb-4">
                      <span className="text-6xl">{item.icon}</span>
                    </div>
                    <div className="text-center">
                      <div className="bg-emerald-600 text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-3">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.crop}</h3>
                      <p className="text-sm text-emerald-700 font-semibold mb-2">{item.benefit}</p>
                      <p className="text-xs text-gray-600">{item.examples}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h4 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Avantages de la Rotation
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-gray-700">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Améliore la structure et la fertilité du sol</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Réduit les maladies et parasites spécifiques</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Optimise l'utilisation des nutriments</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Augmente les rendements à long terme</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Exemple de Plan de Rotation */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white">
              <h3 className="text-2xl font-bold mb-6">Plan de Rotation sur 4 Ans</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h4 className="font-bold text-xl mb-4">Parcelle A</h4>
                  <div className="space-y-2 text-sm">
                    <p>An 1: Légumineuses 🫘</p>
                    <p>An 2: Céréales 🌾</p>
                    <p>An 3: Racines 🥕</p>
                    <p>An 4: Cultures Vertes 🥬</p>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h4 className="font-bold text-xl mb-4">Parcelle B</h4>
                  <div className="space-y-2 text-sm">
                    <p>An 1: Céréales 🌾</p>
                    <p>An 2: Racines 🥕</p>
                    <p>An 3: Cultures Vertes 🥬</p>
                    <p>An 4: Légumineuses 🫘</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Irrigation */}
        {activeTab === "irrigation" && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="flex items-start gap-4 mb-8">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-4 rounded-xl">
                  <Droplets className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Gestion de l'Irrigation</h2>
                  <p className="text-gray-600 text-lg">
                    Techniques pour optimiser l'utilisation de l'eau
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {irrigationTips.map((tip, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 text-center"
                  >
                    <div className="bg-blue-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      {tip.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{tip.title}</h3>
                    <p className="text-blue-600 font-semibold mb-2">{tip.desc}</p>
                    <p className="text-sm text-gray-600">{tip.details}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                  <h4 className="font-bold text-lg text-gray-900 mb-4">⏰ Quand Arroser ?</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Tôt le matin (6h-9h) - Idéal</li>
                    <li>• En soirée (18h-20h) - Acceptable</li>
                    <li>• Éviter midi (12h-15h) - Évaporation élevée</li>
                  </ul>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <h4 className="font-bold text-lg text-gray-900 mb-4">💧 Quantité d'Eau</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Légumes: 20-30L/m² par semaine</li>
                    <li>• Céréales: 15-25L/m² par semaine</li>
                    <li>• Arbres fruitiers: 50-100L par arbre</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tableau des besoins en eau */}
            <div className="bg-white rounded-2xl shadow-xl p-8 overflow-x-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Besoins en Eau par Culture</h3>
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-100">
                    <th className="px-6 py-3 text-left font-bold text-gray-900">Culture</th>
                    <th className="px-6 py-3 text-left font-bold text-gray-900">Besoin</th>
                    <th className="px-6 py-3 text-left font-bold text-gray-900">Fréquence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4">🍅 Tomate</td>
                    <td className="px-6 py-4">Élevé</td>
                    <td className="px-6 py-4">Tous les 2-3 jours</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4">🌽 Maïs</td>
                    <td className="px-6 py-4">Moyen</td>
                    <td className="px-6 py-4">Tous les 5-7 jours</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4">🥕 Carotte</td>
                    <td className="px-6 py-4">Faible à Moyen</td>
                    <td className="px-6 py-4">Tous les 7-10 jours</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4">🌾 Blé</td>
                    <td className="px-6 py-4">Faible</td>
                    <td className="px-6 py-4">Selon pluie naturelle</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Lutte Antiparasitaire */}
        {activeTab === "pest" && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="flex items-start gap-4 mb-8">
                <div className="bg-gradient-to-br from-red-500 to-orange-600 p-4 rounded-xl">
                  <Bug className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Lutte Antiparasitaire Écologique</h2>
                  <p className="text-gray-600 text-lg">
                    Protégez vos cultures naturellement
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {pestControl.map((method, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border-2 border-orange-200 hover:border-orange-400 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-5xl">{method.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{method.method}</h3>
                          <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                            {method.eco}
                          </span>
                        </div>
                        <p className="text-gray-600">{method.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <h4 className="font-bold text-lg text-gray-900 mb-4">🌱 Associations de Plantes Bénéfiques</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold text-gray-800 mb-2">🍅 Tomates + Basilic</p>
                    <p className="text-sm text-gray-600">Le basilic repousse les mouches et améliore le goût</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 mb-2">🥕 Carottes + Oignons</p>
                    <p className="text-sm text-gray-600">Protection mutuelle contre les parasites</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 mb-2">🥒 Concombres + Capucines</p>
                    <p className="text-sm text-gray-600">Les capucines attirent les pucerons loin des concombres</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 mb-2">🌽 Maïs + Haricots</p>
                    <p className="text-sm text-gray-600">Les haricots enrichissent le sol en azote</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recettes naturelles */}
            <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white">
              <h3 className="text-2xl font-bold mb-6">🧪 Recettes Naturelles</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h4 className="font-bold text-xl mb-3">Anti-Pucerons au Savon</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• 1L d'eau</li>
                    <li>• 1 cuillère à soupe de savon noir</li>
                    <li>• Vaporiser sur les plantes</li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h4 className="font-bold text-xl mb-3">Décoction d'Ail</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• 100g d'ail écrasé</li>
                    <li>• 1L d'eau bouillante</li>
                    <li>• Laisser infuser 24h, filtrer et pulvériser</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Technique;