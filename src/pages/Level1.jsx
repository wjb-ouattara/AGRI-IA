import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Droplets, Mountain, Building2, ChevronLeft, ChevronRight, Check } from "lucide-react";

const Level1 = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 5;
  const [formData, setFormData] = useState({
    soil_type: null,
    water_retention: null,
    zone_type: null,
    area_type: null,
    latitude: "",
    longitude: ""
  });

  const canGoNext = () => {
    if (step === 1) return formData.soil_type;
    if (step === 2) return formData.water_retention;
    if (step === 3) return formData.area_type;
    if (step === 4) return formData.zone_type;
    if (step === 5) return formData.latitude && formData.longitude;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-amber-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Niveau 1 - Débutant
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Analyse Simplifiée du Sol
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Répondez à quelques questions simples pour obtenir une recommandation personnalisée
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-3">
            <span className="text-sm font-semibold text-gray-700">
              Question {step} sur {totalSteps}
            </span>
            <span className="text-sm font-semibold text-emerald-600">
              {Math.round((step / totalSteps) * 100)}% complété
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-teal-500 h-3 rounded-full transition-all duration-500 ease-out relative"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-100">
          {/* Step 1 - Type de Sol */}
          {step === 1 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mountain className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Quel est le type de votre sol ?
                  </h3>
                  <p className="text-gray-600">
                    Regardez la couleur et la texture de la terre de votre terrain
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => setFormData({ ...formData, soil_type: "sableux" })}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                    formData.soil_type === "sableux"
                      ? "border-amber-500 bg-amber-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-amber-300 hover:shadow-md"
                  }`}
                >
                  {formData.soil_type === "sableux" && (
                    <div className="absolute -top-3 -right-3 bg-amber-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="bg-gradient-to-br from-amber-400 to-yellow-600 w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">
                    🏖️
                  </div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Sableux</h4>
                  <p className="text-sm text-gray-600">Sol léger, granuleux, de couleur claire</p>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, soil_type: "argileux" })}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                    formData.soil_type === "argileux"
                      ? "border-red-500 bg-red-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-red-300 hover:shadow-md"
                  }`}
                >
                  {formData.soil_type === "argileux" && (
                    <div className="absolute -top-3 -right-3 bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="bg-gradient-to-br from-red-500 to-rose-700 w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">
                    🧱
                  </div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Argileux</h4>
                  <p className="text-sm text-gray-600">Sol compact, collant, rouge-brun</p>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, soil_type: "noir" })}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                    formData.soil_type === "noir"
                      ? "border-gray-700 bg-gray-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-gray-400 hover:shadow-md"
                  }`}
                >
                  {formData.soil_type === "noir" && (
                    <div className="absolute -top-3 -right-3 bg-gray-700 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="bg-gradient-to-br from-gray-700 to-gray-900 w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">
                    🌑
                  </div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Noir</h4>
                  <p className="text-sm text-gray-600">Sol riche, sombre, humifère</p>
                </button>
              </div>
            </div>
          )}

          {/* Step 2 - Rétention d'eau */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Droplets className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Rétention d'eau après la pluie ?
                  </h3>
                  <p className="text-gray-600">
                    Combien de temps l'eau reste-t-elle visible sur le sol ?
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => setFormData({ ...formData, water_retention: "faible" })}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                    formData.water_retention === "faible"
                      ? "border-amber-500 bg-amber-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-amber-300 hover:shadow-md"
                  }`}
                >
                  {formData.water_retention === "faible" && (
                    <div className="absolute -top-3 -right-3 bg-amber-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="text-4xl mb-4">☀️</div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Faible</h4>
                  <p className="text-sm text-gray-600">L'eau disparaît rapidement (1-2h)</p>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, water_retention: "moyen" })}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                    formData.water_retention === "moyen"
                      ? "border-yellow-500 bg-yellow-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-yellow-300 hover:shadow-md"
                  }`}
                >
                  {formData.water_retention === "moyen" && (
                    <div className="absolute -top-3 -right-3 bg-yellow-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="text-4xl mb-4">⛅</div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Moyenne</h4>
                  <p className="text-sm text-gray-600">L'eau reste quelques heures (3-6h)</p>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, water_retention: "forte" })}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                    formData.water_retention === "forte"
                      ? "border-blue-500 bg-blue-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-blue-300 hover:shadow-md"
                  }`}
                >
                  {formData.water_retention === "forte" && (
                    <div className="absolute -top-3 -right-3 bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="text-4xl mb-4">💧</div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Forte</h4>
                  <p className="text-sm text-gray-600">L'eau stagne longtemps (+12h)</p>
                </button>
              </div>
            </div>
          )}

          {/* Step 3 - Zone */}
          {step === 3 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mountain className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Type de zone ?
                  </h3>
                  <p className="text-gray-600">
                    Décrivez l'humidité générale de votre terrain
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => setFormData({ ...formData, area_type: "sèche" })}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                    formData.area_type === "sèche"
                      ? "border-amber-500 bg-amber-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-amber-300 hover:shadow-md"
                  }`}
                >
                  {formData.area_type === "sèche" && (
                    <div className="absolute -top-3 -right-3 bg-amber-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="text-4xl mb-4">🏜️</div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Zone Sèche</h4>
                  <p className="text-sm text-gray-600">Peu d'humidité, sol souvent sec</p>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, area_type: "humide" })}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                    formData.area_type === "humide"
                      ? "border-emerald-500 bg-emerald-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-emerald-300 hover:shadow-md"
                  }`}
                >
                  {formData.area_type === "humide" && (
                    <div className="absolute -top-3 -right-3 bg-emerald-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="text-4xl mb-4">🌿</div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Zone Humide</h4>
                  <p className="text-sm text-gray-600">Humidité régulière, végétation dense</p>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, area_type: "inondable" })}
                  className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                    formData.area_type === "inondable"
                      ? "border-blue-500 bg-blue-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-blue-300 hover:shadow-md"
                  }`}
                >
                  {formData.area_type === "inondable" && (
                    <div className="absolute -top-3 -right-3 bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="text-4xl mb-4">🌊</div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Inondable</h4>
                  <p className="text-sm text-gray-600">Zone susceptible aux inondations</p>
                </button>
              </div>
            </div>
          )}

          {/* Step 4 - Région */}
          {step === 4 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Type de région ?
                  </h3>
                  <p className="text-gray-600">
                    Votre terrain est-il en zone rurale ou urbaine ?
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                <button
                  onClick={() => setFormData({ ...formData, zone_type: "rurale" })}
                  className={`group relative p-8 rounded-xl border-2 transition-all duration-300 ${
                    formData.zone_type === "rurale"
                      ? "border-green-500 bg-green-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-green-300 hover:shadow-md"
                  }`}
                >
                  {formData.zone_type === "rurale" && (
                    <div className="absolute -top-3 -right-3 bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="text-5xl mb-4">🌾</div>
                  <h4 className="font-bold text-xl text-gray-900 mb-2">Zone Rurale</h4>
                  <p className="text-sm text-gray-600">Campagne, village, zone agricole</p>
                </button>

                <button
                  onClick={() => setFormData({ ...formData, zone_type: "urbaine" })}
                  className={`group relative p-8 rounded-xl border-2 transition-all duration-300 ${
                    formData.zone_type === "urbaine"
                      ? "border-indigo-500 bg-indigo-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-indigo-300 hover:shadow-md"
                  }`}
                >
                  {formData.zone_type === "urbaine" && (
                    <div className="absolute -top-3 -right-3 bg-indigo-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <div className="text-5xl mb-4">🏙️</div>
                  <h4 className="font-bold text-xl text-gray-900 mb-2">Zone Urbaine</h4>
                  <p className="text-sm text-gray-600">Ville, périphérie urbaine</p>
                </button>
              </div>
            </div>
          )}

          {/* Step 5 - GPS */}
          {step === 5 && (
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-red-500 to-orange-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Coordonnées GPS
                  </h3>
                  <p className="text-gray-600">
                    Aidez-nous à localiser précisément votre terrain
                  </p>
                </div>
              </div>

              <div className="space-y-4 max-w-md mx-auto">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Latitude
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: 33.5731"
                    value={formData.latitude}
                    onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Longitude
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: -7.5898"
                    value={formData.longitude}
                    onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6">
                  <p className="text-sm text-blue-800">
                    💡 <strong>Astuce :</strong> Utilisez Google Maps pour trouver vos coordonnées GPS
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
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 hover:scale-105 shadow-lg"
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
                  state: { formData }
                }}
                className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                  canGoNext()
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 hover:scale-105 shadow-xl"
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

export default Level1;