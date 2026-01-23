import { Brain, Database, TrendingUp, Zap, CheckCircle, Code } from "lucide-react";

const Fonctionnement = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-indigo-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Comment fonctionne SmartAgri ?
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez la technologie derrière notre système de prédiction intelligent
          </p>
        </div>

        {/* Architecture */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Architecture du Système</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Database,
                title: "Collecte de Données",
                desc: "Vos informations sont collectées via nos formulaires intelligents",
                color: "from-blue-500 to-cyan-600"
              },
              {
                icon: Brain,
                title: "Traitement IA",
                desc: "Notre intelligence artificielle analyse les données",
                color: "from-purple-500 to-pink-600"
              },
              {
                icon: Code,
                title: "Modèle ML",
                desc: "Algorithmes de Machine Learning prédictifs",
                color: "from-emerald-500 to-teal-600"
              },
              {
                icon: TrendingUp,
                title: "Résultats",
                desc: "Recommandations personnalisées et précises",
                color: "from-amber-500 to-orange-600"
              }
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                  <div className={`bg-gradient-to-br ${step.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-gray-900">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-gray-300 to-transparent z-10"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Technologies utilisées */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Technologies Utilisées</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Zap className="w-6 h-6" />
                Intelligence Artificielle
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-300" />
                  <span>Réseaux de neurones profonds (Deep Learning)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-300" />
                  <span>Algorithmes de régression avancés</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-300" />
                  <span>Forêts aléatoires (Random Forest)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-300" />
                  <span>XGBoost pour une précision maximale</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Code className="w-6 h-6" />
                Stack Technique
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-300" />
                  <span>Python & TensorFlow pour le ML</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-300" />
                  <span>React.js pour l'interface utilisateur</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-300" />
                  <span>FastAPI pour l'API backend</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-300" />
                  <span>PostgreSQL pour la base de données</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Précision du modèle */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Performance du Modèle</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-emerald-50 rounded-xl">
              <div className="text-5xl font-bold text-emerald-600 mb-2">98%</div>
              <p className="text-gray-700 font-semibold">Précision IA</p>
            </div>

            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-5xl font-bold text-blue-600 mb-2">50K+</div>
              <p className="text-gray-700 font-semibold">Données d'Entraînement</p>
            </div>

            <div className="text-center p-6 bg-purple-50 rounded-xl">
              <div className="text-5xl font-bold text-purple-600 mb-2">15+</div>
              <p className="text-gray-700 font-semibold">Cultures Analysées</p>
            </div>
          </div>
        </div>

        {/* Processus détaillé */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Processus Détaillé</h2>
          
          {[
            {
              num: "01",
              title: "Collecte des Données",
              desc: "Vous remplissez le formulaire correspondant à votre niveau (1, 2 ou 3). Plus vous fournissez de données, plus la prédiction sera précise.",
              color: "bg-blue-500"
            },
            {
              num: "02",
              title: "Normalisation",
              desc: "Les données sont nettoyées et normalisées pour être compatibles avec notre modèle d'IA. Les valeurs manquantes sont estimées intelligemment.",
              color: "bg-purple-500"
            },
            {
              num: "03",
              title: "Analyse par l'IA",
              desc: "Notre réseau de neurones analyse les données en comparant avec des milliers de cas similaires dans notre base de données.",
              color: "bg-emerald-500"
            },
            {
              num: "04",
              title: "Prédiction",
              desc: "Le modèle génère des scores de compatibilité pour chaque culture possible, classés par ordre de rendement potentiel.",
              color: "bg-amber-500"
            },
            {
              num: "05",
              title: "Recommandations",
              desc: "Vous recevez des conseils personnalisés pour optimiser votre sol et maximiser vos rendements.",
              color: "bg-red-500"
            }
          ].map((process, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-6">
                <div className={`${process.color} text-white w-16 h-16 rounded-xl flex items-center justify-center font-bold text-2xl flex-shrink-0`}>
                  {process.num}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{process.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{process.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Fonctionnement;