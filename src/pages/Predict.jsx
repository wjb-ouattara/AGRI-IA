import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { TrendingUp, Sprout, Droplets, AlertCircle, CheckCircle, ArrowRight, Download, Share2 } from "lucide-react";

const Predict = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [prediction, setPrediction] = useState(null);

  // Simuler une prédiction (à remplacer par votre API)
  useEffect(() => {
    setTimeout(() => {
      setPrediction({
        topCrop: "Maïs",
        confidence: 92,
        yield: 85,
        recommendations: [
          { crop: "Maïs", score: 92, yield: "8.5 tonnes/ha", icon: "🌽" },
          { crop: "Blé", score: 78, yield: "6.2 tonnes/ha", icon: "🌾" },
          { crop: "Riz", score: 65, yield: "5.8 tonnes/ha", icon: "🌾" },
          { crop: "Tomate", score: 58, yield: "45 tonnes/ha", icon: "🍅" },
        ],
        soilHealth: {
          ph: "Optimal",
          nutrients: "Bon",
          moisture: "Adéquat"
        },
        improvements: [
          "Ajouter 20kg/ha d'azote supplémentaire",
          "Maintenir un pH entre 6.0 et 7.0",
          "Irrigation recommandée tous les 5-7 jours"
        ]
      });
      setLoading(false);
    }, 2500);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="absolute inset-0 border-8 border-emerald-200 rounded-full"></div>
            <div className="absolute inset-0 border-8 border-emerald-600 rounded-full border-t-transparent animate-spin"></div>
            <Sprout className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Analyse en cours...</h2>
          <p className="text-gray-600">Notre IA traite vos données</p>
          <div className="mt-8 space-y-2">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              Vérification des données
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              Analyse du sol
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <div className="w-4 h-4 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
              Prédiction des cultures...
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-amber-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100
           text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <CheckCircle className="w-4 h-4" />
            Analyse Terminée
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Vos Résultats de Prédiction
          </h1>
          <p className="text-xl text-gray-600">
            Basés sur l'analyse intelligente de votre sol
          </p>
        </div>

        {/* Top Recommendation Card */}
        <div className="bg-gradient-to-br from-emerald-600
         to-teal-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-sm font-semibold text-emerald-100 mb-2">Culture Recommandée</div>
              <h2 className="text-5xl font-bold mb-4 flex items-center gap-3">
                <span className="text-6xl">🌽</span>
                {prediction.topCrop}
              </h2>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl">
              <div className="text-sm text-emerald-100 mb-1">Précision</div>
              <div className="text-3xl font-bold">{prediction.confidence}%</div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5" />
                <span className="font-semibold">Rendement Estimé</span>
              </div>
              <div className="text-2xl font-bold">{prediction.yield}%</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sprout className="w-5 h-5" />
                <span className="font-semibold">Santé du Sol</span>
              </div>
              <div className="text-2xl font-bold">Excellent</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Droplets className="w-5 h-5" />
                <span className="font-semibold">Irrigation</span>
              </div>
              <div className="text-2xl font-bold">Normale</div>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="flex-1 bg-white text-emerald-700 px-6 py-3
             rounded-xl font-semibold hover:bg-emerald-50 transition-all
             duration-300 flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              Télécharger le Rapport
            </button>
            <button className="flex-1 bg-white/20 backdrop-blur-sm
             text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30
              transition-all duration-300 flex items-center justify-center gap-2">
              <Share2 className="w-5 h-5" />
              Partager
            </button>
          </div>
        </div>

        {/* All Recommendations */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Toutes les Cultures Compatibles</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {prediction.recommendations.map((rec, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border-2 ${
                  idx === 0 ? "border-emerald-500" : "border-gray-100"
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-5xl">{rec.icon}</span>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">{rec.crop}</h4>
                      <p className="text-sm text-gray-600">Rendement: {rec.yield}</p>
                    </div>
                  </div>
                  {idx === 0 && (
                    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">
                      MEILLEUR
                    </span>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-gray-700">Score de compatibilité</span>
                    <span className="font-bold text-emerald-600">{rec.score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${
                        rec.score >= 90
                          ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                          : rec.score >= 70
                          ? "bg-gradient-to-r from-amber-500 to-orange-500"
                          : "bg-gradient-to-r from-gray-400 to-gray-500"
                      }`}
                      style={{ width: `${rec.score}%` }}
                    ></div>
                  </div>
                </div>

                <Link
                  to={`/crop-details/${rec.crop.toLowerCase()}`}
                  className="flex items-center justify-center gap-2 w-full bg-gray-100
                   text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 
                   transition-all duration-300 font-semibold text-sm"
                >
                  Voir les détails
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Soil Health Analysis */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Analyse de la Santé du Sol</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-4xl mb-2">⚗️</div>
              <h4 className="font-bold text-lg text-gray-900 mb-1">pH du Sol</h4>
              <p className="text-blue-600 font-semibold">{prediction.soilHealth.ph}</p>
            </div>

            <div className="text-center p-6 bg-green-50 rounded-xl">
              <div className="text-4xl mb-2">🌿</div>
              <h4 className="font-bold text-lg text-gray-900 mb-1">Nutriments</h4>
              <p className="text-green-600 font-semibold">{prediction.soilHealth.nutrients}</p>
            </div>

            <div className="text-center p-6 bg-cyan-50 rounded-xl">
              <div className="text-4xl mb-2">💧</div>
              <h4 className="font-bold text-lg text-gray-900 mb-1">Humidité</h4>
              <p className="text-cyan-600 font-semibold">{prediction.soilHealth.moisture}</p>
            </div>
          </div>
        </div>

        {/* Recommendations for Improvement */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 
        rounded-2xl shadow-xl p-8 mb-8 border border-amber-200">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-amber-500 p-3 rounded-xl">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Recommandations d'Amélioration</h3>
              <p className="text-gray-600">Actions pour optimiser votre rendement</p>
            </div>
          </div>

          <div className="space-y-3">
            {prediction.improvements.map((improvement, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl">
                <div className="bg-amber-100 text-amber-700 w-8 h-8 rounded-full 
                flex items-center justify-center font-bold flex-shrink-0">
                  {idx + 1}
                </div>
                <p className="text-gray-700 pt-1">{improvement}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link
            to="/technique"
            className="bg-white border-2 border-emerald-600
             text-emerald-700 px-8 py-4 rounded-xl font-semibold
             hover:bg-emerald-50 transition-all duration-300 
             flex items-center justify-center gap-2 text-center"
          >
            📚 Conseils de Culture
          </Link>
          <Link
            to="/premium"
            className="bg-gradient-to-r from-amber-500 to-orange-500
             text-white px-8 py-4 rounded-xl font-semibold hover:from-amber-600
             hover:to-orange-600 transition-all duration-300 flex items-center
             justify-center gap-2 text-center shadow-lg"
          >
            ⭐ Passer à Premium
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Predict;