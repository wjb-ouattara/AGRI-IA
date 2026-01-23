import React from 'react';
import { Leaf, Droplets, TrendingUp, MapPin, Brain, Sprout, Users, UserCheck, Building2, ChevronRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-amber-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-amber-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
              <span className="text-sm font-medium flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Intelligence Artificielle pour l'Agriculture
              </span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-center mb-6 leading-tight">
            Cultivez l'Excellence
            <span className="block text-amber-300 mt-2">Sans Analyse de Sol</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-center text-emerald-50 max-w-3xl mx-auto mb-12">
            Notre IA prédit les cultures optimales pour votre terrain et maximise vos rendements
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Link to="/level1" className="group bg-white text-emerald-700 px-8 py-4 rounded-xl shadow-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
              <Sprout className="w-5 h-5" />
              Commencer Gratuitement
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/fonctionnement" className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300 font-semibold text-lg flex items-center justify-center gap-2">
              <Leaf className="w-5 h-5" />
              En Savoir Plus
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-emerald-100 text-sm">Précision IA</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">+45%</div>
              <div className="text-emerald-100 text-sm">Rendement Moyen</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-emerald-100 text-sm">Support Expert</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pourquoi SmartAgri ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Une solution complète pour optimiser vos cultures sans laboratoire coûteux
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-emerald-500">
            <div className="bg-gradient-to-br from-red-500 to-orange-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Sans Laboratoire</h3>
            <p className="text-gray-600 leading-relaxed">
              Accédez à des recommandations précises même sans analyse de sol traditionnelle. Notre IA s'adapte à vos réponses.
            </p>
          </div>

          <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-emerald-500">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Intelligence Artificielle</h3>
            <p className="text-gray-600 leading-relaxed">
              Modèle ML entraîné sur des milliers de données agricoles pour prédire les cultures optimales avec précision.
            </p>
          </div>

          <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-emerald-500">
            <div className="bg-gradient-to-br from-amber-500 to-yellow-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Rendement Maximisé</h3>
            <p className="text-gray-600 leading-relaxed">
              Augmentez jusqu'à 45% vos rendements en cultivant ce qui convient vraiment à votre sol.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-gradient-to-br from-gray-50 to-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Comment ça marche ?
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Users, title: "Répondez", desc: "Questions simples sur votre terrain", color: "from-blue-500 to-indigo-600" },
              { icon: Brain, title: "IA Analyse", desc: "Notre système traite vos données", color: "from-purple-500 to-pink-600" },
              { icon: Sprout, title: "Prédiction ML", desc: "Modèle de Machine Learning", color: "from-emerald-500 to-teal-600" },
              { icon: TrendingUp, title: "Résultats", desc: "Recommandations personnalisées", color: "from-amber-500 to-orange-600" }
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                  <div className={`bg-gradient-to-br ${step.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">{step.title}</h4>
                  <p className="text-gray-600 text-sm">{step.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-emerald-400 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Levels Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choisissez Votre Niveau
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trois niveaux adaptés à vos besoins et à la qualité de vos données
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Niveau 1 */}
          <div className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-emerald-100 hover:border-emerald-400">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-emerald-400 to-teal-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Niveau 1</h3>
                  <p className="text-emerald-600 font-semibold">Débutant</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Questions simples sur votre terrain. Idéal pour les agriculteurs sans données techniques.
              </p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span className="text-sm">5 questions simples</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span className="text-sm">Prédiction rapide</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span className="text-sm">100% Gratuit</span>
                </li>
              </ul>

              <Link to="/level1" className="block w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 text-center group-hover:scale-105">
                Commencer
              </Link>
            </div>
          </div>

          {/* Niveau 2 */}
          <div className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-amber-100 hover:border-amber-400 transform md:scale-105">
            <div className="absolute top-0 right-0 bg-gradient-to-br from-amber-400 to-orange-500 text-white px-4 py-1 text-xs font-bold rounded-bl-xl">
              POPULAIRE
            </div>
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 to-orange-500"></div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-amber-400 to-orange-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Niveau 2</h3>
                  <p className="text-amber-600 font-semibold">Intermédiaire</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Données agricoles partielles. Pour ceux qui ont quelques informations sur leur sol.
              </p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-3 h-3 text-amber-600" />
                  </div>
                  <span className="text-sm">Données partielles</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-3 h-3 text-amber-600" />
                  </div>
                  <span className="text-sm">Analyse approfondie</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-3 h-3 text-amber-600" />
                  </div>
                  <span className="text-sm">Conseils personnalisés</span>
                </li>
              </ul>

              <Link to="/level2" className="block w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300 text-center group-hover:scale-105">
                Commencer
              </Link>
            </div>
          </div>

          {/* Niveau 3 */}
          <div className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-purple-100 hover:border-purple-400">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-400 to-indigo-500"></div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-purple-400 to-indigo-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Niveau 3</h3>
                  <p className="text-purple-600 font-semibold">Expert</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Données exactes et complètes. Pour les coopératives et professionnels.
              </p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-3 h-3 text-purple-600" />
                  </div>
                  <span className="text-sm">Données précises</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-3 h-3 text-purple-600" />
                  </div>
                  <span className="text-sm">Précision maximale</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-3 h-3 text-purple-600" />
                  </div>
                  <span className="text-sm">Rapport complet</span>
                </li>
              </ul>

              <Link to="/level3" className="block w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 text-center group-hover:scale-105">
                Commencer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600 text-white py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center px-6">
          <Leaf className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Prêt à Révolutionner Votre Production ?
          </h2>
          <p className="text-xl text-emerald-50 mb-10 max-w-2xl mx-auto">
            Rejoignez des milliers d'agriculteurs qui optimisent déjà leurs cultures avec SmartAgri
          </p>
          <Link to="/predict" className="inline-flex items-center gap-3 bg-white text-emerald-700 px-10 py-5 rounded-xl text-lg font-bold hover:scale-105 transition-all duration-300 shadow-2xl">
            <Sprout className="w-6 h-6" />
            Lancer l'Analyse Maintenant
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;