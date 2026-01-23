import { useState } from "react";
import { Link } from "react-router-dom";
import {FlaskConical, Droplets, Wind, Sun, ChevronLeft, ChevronRight, Check, Info, Microscope } from "lucide-react";

const Level3 = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 8;
  const [formData, setFormData] = useState({
    ph: "",
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    rainfall: "",
    ec: "", // Conductivité électrique
    organicMatter: "",
    calcium: "",
    magnesium: "",
    sulfur: "",
    iron: "",
    zinc: "",
    copper: "",
    manganese: "",
    boron: ""
  });

  const canGoNext = () => {
    if (step === 1) return formData.ph !== "" && formData.ec !== "";
    if (step === 2) return formData.nitrogen !== "" && formData.phosphorus !== "" && formData.potassium !== "";
    if (step === 3) return formData.calcium !== "" && formData.magnesium !== "" && formData.sulfur !== "";
    if (step === 4) return formData.iron !== "" && formData.zinc !== "" && formData.copper !== "";
    if (step === 5) return formData.manganese !== "" && formData.boron !== "";
    if (step === 6) return formData.organicMatter !== "";
    if (step === 7) return formData.temperature !== "" && formData.humidity !== "";
    if (step === 8) return formData.rainfall !== "";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-indigo-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Niveau 3 - Expert
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Analyse Complète et Précise
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Fournissez toutes les données de laboratoire pour une prédiction optimale
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-3">
            <span className="text-sm font-semibold text-gray-700">
              Étape {step} sur {totalSteps}
            </span>
            <span className="text-sm font-semibold text-purple-600">
              {Math.round((step / totalSteps) * 100)}% complété
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-purple-500 to-indigo-500 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-100">
          {/* Step 1 - pH & EC */}
          {step === 1 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FlaskConical className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Paramètres de base du sol
                  </h3>
                  <p className="text-gray-600">
                    pH et conductivité électrique
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    pH du sol
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="14"
                    placeholder="Ex: 6.5"
                    value={formData.ph}
                    onChange={(e) => setFormData({ ...formData, ph: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Conductivité Électrique (dS/m)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Ex: 1.2"
                    value={formData.ec}
                    onChange={(e) => setFormData({ ...formData, ec: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="text-sm text-blue-800 flex items-start gap-2">
                  <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Info :</strong> La CE mesure la salinité du sol. Une valeur entre 0-2 dS/m est généralement idéale.
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* Step 2 - NPK (Macronutriments principaux) */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">NPK</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Macronutriments NPK
                  </h3>
                  <p className="text-gray-600">
                    Azote, Phosphore et Potassium (mg/kg ou ppm)
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded font-bold text-xs">N</span>
                    Azote (N)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 40"
                    value={formData.nitrogen}
                    onChange={(e) => setFormData({ ...formData, nitrogen: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded font-bold text-xs">P</span>
                    Phosphore (P)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 60"
                    value={formData.phosphorus}
                    onChange={(e) => setFormData({ ...formData, phosphorus: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded font-bold text-xs">K</span>
                    Potassium (K)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 80"
                    value={formData.potassium}
                    onChange={(e) => setFormData({ ...formData, potassium: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3 - Macronutriments secondaires */}
          {step === 3 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Microscope className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Macronutriments secondaires
                  </h3>
                  <p className="text-gray-600">
                    Calcium, Magnésium et Soufre (mg/kg)
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-cyan-100 text-cyan-700 px-2 py-1 rounded font-bold text-xs">Ca</span>
                    Calcium
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 1500"
                    value={formData.calcium}
                    onChange={(e) => setFormData({ ...formData, calcium: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-pink-100 text-pink-700 px-2 py-1 rounded font-bold text-xs">Mg</span>
                    Magnésium
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 200"
                    value={formData.magnesium}
                    onChange={(e) => setFormData({ ...formData, magnesium: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded font-bold text-xs">S</span>
                    Soufre
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 15"
                    value={formData.sulfur}
                    onChange={(e) => setFormData({ ...formData, sulfur: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4 - Micronutriments (partie 1) */}
          {step === 4 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Microscope className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Micronutriments essentiels
                  </h3>
                  <p className="text-gray-600">
                    Fer, Zinc et Cuivre (mg/kg ou ppm)
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-red-100 text-red-700 px-2 py-1 rounded font-bold text-xs">Fe</span>
                    Fer
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 4.5"
                    value={formData.iron}
                    onChange={(e) => setFormData({ ...formData, iron: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded font-bold text-xs">Zn</span>
                    Zinc
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 1.2"
                    value={formData.zinc}
                    onChange={(e) => setFormData({ ...formData, zinc: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded font-bold text-xs">Cu</span>
                    Cuivre
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 0.8"
                    value={formData.copper}
                    onChange={(e) => setFormData({ ...formData, copper: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 5 - Micronutriments (partie 2) */}
          {step === 5 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Microscope className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Autres micronutriments
                  </h3>
                  <p className="text-gray-600">
                    Manganèse et Bore (mg/kg ou ppm)
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded font-bold text-xs">Mn</span>
                    Manganèse
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 3.5"
                    value={formData.manganese}
                    onChange={(e) => setFormData({ ...formData, manganese: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <span className="bg-teal-100 text-teal-700 px-2 py-1 rounded font-bold text-xs">B</span>
                    Bore
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 0.5"
                    value={formData.boron}
                    onChange={(e) => setFormData({ ...formData, boron: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <p className="text-sm text-purple-800 flex items-start gap-2">
                  <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Important :</strong> Les micronutriments sont nécessaires en petites quantités mais sont essentiels pour la santé des plantes.
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* Step 6 - Matière organique */}
          {step === 6 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-green-600 to-emerald-700 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-2xl">🌿</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Matière organique
                  </h3>
                  <p className="text-gray-600">
                    Taux de matière organique dans le sol (%)
                  </p>
                </div>
              </div>

              <div className="max-w-md mx-auto space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Matière organique (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    placeholder="Ex: 3.5"
                    value={formData.organicMatter}
                    onChange={(e) => setFormData({ ...formData, organicMatter: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <p className="text-sm text-green-800 flex items-start gap-2">
                    <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Optimal :</strong> Un taux de 2-5% est généralement considéré comme bon pour la plupart des cultures.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 7 - Climat */}
          {step === 7 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-amber-500 to-yellow-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sun className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Données climatiques
                  </h3>
                  <p className="text-gray-600">
                    Température et humidité moyennes
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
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
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Droplets className="w-4 h-4" />
                    Humidité relative (%)
                  </label>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    max="100"
                    placeholder="Ex: 70"
                    value={formData.humidity}
                    onChange={(e) => setFormData({ ...formData, humidity: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 8 - Précipitations */}
          {step === 8 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Droplets className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Précipitations
                  </h3>
                  <p className="text-gray-600">
                    Pluviométrie annuelle moyenne
                  </p>
                </div>
              </div>

              <div className="max-w-md mx-auto space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Précipitations annuelles (mm)
                  </label>
                  <input
                    type="number"
                    step="1"
                    placeholder="Ex: 1200"
                    value={formData.rainfall}
                    onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <p className="text-sm text-blue-800 flex items-start gap-2">
                    <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Info :</strong> Ces données permettront une prédiction ultra-précise adaptée à votre climat.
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
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 hover:scale-105 shadow-lg"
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
                  state: { formData, level: 3 }
                }}
                className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                  canGoNext()
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 hover:scale-105 shadow-xl"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed pointer-events-none"
                }`}
              >
                🚀 Lancer l'Analyse Complète
                <ChevronRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Level3;