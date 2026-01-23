import { useState } from "react";
import { Link } from "react-router-dom";
import { FlaskConical, Droplets, Wind, Sun, ChevronLeft, ChevronRight, Check, Info } from "lucide-react";

const Level2 = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 6;
  const [formData, setFormData] = useState({
    ph: "",
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    rainfall: ""
  });

  const canGoNext = () => {
    if (step === 1) return formData.ph !== "";
    if (step === 2) return formData.nitrogen !== "";
    if (step === 3) return formData.phosphorus !== "";
    if (step === 4) return formData.potassium !== "";
    if (step === 5) return formData.temperature !== "" && formData.humidity !== "";
    if (step === 6) return formData.rainfall !== "";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-orange-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Niveau 2 - Intermédiaire
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Analyse avec Données Agricoles
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Fournissez les données partielles de votre sol pour une prédiction plus précise
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-3">
            <span className="text-sm font-semibold text-gray-700">
              Étape {step} sur {totalSteps}
            </span>
            <span className="text-sm font-semibold text-amber-600">
              {Math.round((step / totalSteps) * 100)}% complété
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-amber-500 to-orange-500 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-100">
          {/* Step 1 - pH */}
          {step === 1 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FlaskConical className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    pH du sol
                  </h3>
                  <p className="text-gray-600">
                    Mesurez l'acidité ou l'alcalinité de votre sol (valeur entre 0 et 14)
                  </p>
                </div>
              </div>

              <div className="max-w-md mx-auto space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Valeur du pH
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="14"
                    placeholder="Ex: 6.5"
                    value={formData.ph}
                    onChange={(e) => setFormData({ ...formData, ph: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <p className="text-sm text-blue-800 flex items-start gap-2">
                    <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Rappel :</strong> pH 7 = neutre, pH &lt; 7 = acide, pH &gt; 7 = alcalin
                    </span>
                  </p>
                </div>

                {/* Visual pH Scale */}
                <div className="mt-6">
                  <div className="h-8 rounded-full bg-gradient-to-r from-red-500 via-yellow-300 to-blue-500 relative">
                    {formData.ph && (
                      <div
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-gray-800 rounded-full shadow-lg"
                        style={{ left: `${(parseFloat(formData.ph) / 14) * 100}%` }}
                      ></div>
                    )}
                  </div>
                  <div className="flex justify-between text-xs text-gray-600 mt-2">
                    <span>0 (Acide)</span>
                <span>7 (Neutre)</span>
                <span>14 (Alcalin)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 2 - Azote (N) */}
      {step === 2 && (
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Azote (N)
              </h3>
              <p className="text-gray-600">
                Quantité d'azote dans le sol (en kg/ha ou ppm)
              </p>
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Taux d'azote
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="Ex: 40"
                value={formData.nitrogen}
                onChange={(e) => setFormData({ ...formData, nitrogen: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors text-lg"
              />
            </div>

            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <p className="text-sm text-green-800 flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Info :</strong> L'azote favorise la croissance des feuilles et la couleur verte des plantes
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Step 3 - Phosphore (P) */}
      {step === 3 && (
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Phosphore (P)
              </h3>
              <p className="text-gray-600">
                Quantité de phosphore dans le sol (en kg/ha ou ppm)
              </p>
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Taux de phosphore
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="Ex: 60"
                value={formData.phosphorus}
                onChange={(e) => setFormData({ ...formData, phosphorus: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors text-lg"
              />
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
              <p className="text-sm text-purple-800 flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Info :</strong> Le phosphore stimule le développement des racines et la floraison
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Step 4 - Potassium (K) */}
      {step === 4 && (
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">K</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Potassium (K)
              </h3>
              <p className="text-gray-600">
                Quantité de potassium dans le sol (en kg/ha ou ppm)
              </p>
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Taux de potassium
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="Ex: 80"
                value={formData.potassium}
                onChange={(e) => setFormData({ ...formData, potassium: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors text-lg"
              />
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
              <p className="text-sm text-orange-800 flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Info :</strong> Le potassium renforce la résistance aux maladies et améliore la qualité des fruits
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Step 5 - Température & Humidité */}
      {step === 5 && (
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-amber-500 to-yellow-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
              <Sun className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Climat de votre région
              </h3>
              <p className="text-gray-600">
                Température moyenne et taux d'humidité
              </p>
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Sun className="w-4 h-4" />
                Température moyenne (°C)
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="Ex: 25"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Droplets className="w-4 h-4" />
                Humidité (%)
              </label>
              <input
                type="number"
                step="1"
                min="0"
                max="100"
                placeholder="Ex: 70"
                value={formData.humidity}
                onChange={(e) => setFormData({ ...formData, humidity: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors text-lg"
              />
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-sm text-amber-800 flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Astuce :</strong> Utilisez les données moyennes annuelles de votre région
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Step 6 - Précipitations */}
      {step === 6 && (
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
              <Droplets className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Précipitations annuelles
              </h3>
              <p className="text-gray-600">
                Quantité de pluie moyenne par an (en mm)
              </p>
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pluviométrie (mm/an)
              </label>
              <input
                type="number"
                step="1"
                placeholder="Ex: 1200"
                value={formData.rainfall}
                onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors text-lg"
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm text-blue-800 flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Exemples :</strong> 400mm = sec, 1000mm = modéré, 2000mm+ = très humide
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-12 pt-8 border-t border-gray-200">
        {step > 1 ? (
          <button
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-300 font-semibold"
          >
            <ChevronLeft className="w-5 h-5" />
            Retour
          </button>
        ) : (
          <div></div>
        )}

        {step < totalSteps ? (
          <button
            disabled={!canGoNext()}
            onClick={() => setStep(step + 1)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              canGoNext()
                ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700 hover:scale-105 shadow-lg"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Suivant
            <ChevronRight className="w-5 h-5" />
          </button>
        ) : (
          <Link
            to={{
              pathname: "/predict",
              state: { formData, level: 2 }
            }}
            className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
              canGoNext()
                ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700 hover:scale-105 shadow-xl"
                : "bg-gray-200 text-gray-400 cursor-not-allowed pointer-events-none"
            }`}
          >
            🚀 Lancer la Prédiction
            <ChevronRight className="w-5 h-5" />
          </Link>
        )}
      </div>
    </div>
  </div>
</div>
);
};
export default Level2;