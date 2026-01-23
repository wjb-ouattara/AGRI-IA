import { useState } from "react";
import { Link } from "react-router-dom";

const Level1 = ()=> {
  const [step, setStep] = useState(1);
  const totalSteps = 5;
  const [soilType, setSoilType] = useState(null);
  const [water_retention, setWaterRetention] = useState(null);
  const [zoneType, setZoneType] = useState(null);
  const [areaType, setAreaType] = useState(null);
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
    <div className="min-h-screen bg-gray-50 px-6 py-20">
      <h1 className="text-3xl font-bold text-center mb-4">
        Analyse simplifiée du sol
      </h1>

      <p className="text-center text-gray-600 mb-8">
        Répondez à quelques questions simples pour obtenir une recommandation.
      </p>

      {/* Progress bar */}
      <div className="max-w-xl mx-auto mb-8">
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-green-600 h-3 rounded-full transition-all"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        {step === 1 && (
          <>
            <h3 className="font-semibold mb-4">Quel est le type de votre sol ?</h3>
            <div className="space-x-3">
              <button
                onClick={() => {
                  setSoilType("sableux")
                  setFormData({ ...formData, soil_type: "sableux" });
                }}
                className={`px-4 py-2 rounded text-white
                  ${soilType === "sableux"
                    ? "bg-amber-700 ring-4 ring-amber-300"
                    : "bg-amber-600"}`} 
              >
                Sableux
              </button>
              <button
                  onClick={() => {
                    setSoilType("argileux");
                    setFormData({ ...formData, soil_type: "argileux" });
                  }}
                  className={`px-4 py-2 rounded text-white
                    ${soilType === "argileux"
                      ? "bg-red-800 ring-4 ring-red-300"
                      : "bg-red-700"}`}
                >
                  Argileux
                </button>

              <button
                onClick={() => {
                  setSoilType("noir");
                  setFormData({ ...formData, soil_type: "noir" });
                }}
                className={`px-4 py-2 rounded text-white
                  ${soilType === "noir"
                    ? "bg-gray-950 ring-4 ring-gray-400"
                    : "bg-gray-900"}`}
              >
                Noir
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h3>Est-ce que l’eau reste longtemps après la pluie ?</h3>
            <div className="space-x-3 mt-4">
              <button 
                 onClick={() =>{
                    setWaterRetention("faible")
                    setFormData({ ...formData, water_retention: "faible" })}}
                  className={`px-4 py-2 text-white rounded
                    ${water_retention === "faible"
                      ? "bg-amber-700 ring-4 ring-amber-300"
                      : "bg-amber-600"}
                    `}
              >
                faiblement
              </button>
              <button 
                onClick={() =>{
                    setWaterRetention("moyen"),
                    setFormData({ ...formData, water_retention: "moyen" })}}
              className={`px-4 py-2 text-white rounded
                    ${water_retention === "moyen"
                      ? "bg-yellow-200 ring-4 ring-amber-400"
                      : "bg-yellow-300"}
                    `}
              >
                modérément
              </button>
              <button
                  onClick={() =>{
                    setWaterRetention("forte"),
                    setFormData({ ...formData, water_retention: "forte" })}}
               className={`px-4 py-2 text-white rounded
                    ${water_retention === "forte"
                      ? "bg-red-300 ring-4 ring-red-500"
                      : "bg-red-400"}
                    `}
                    >
                fortement
              </button>
            </div>
          </>
        )}     

        {step === 3 && (
          <>
            <h3> La zone  ?</h3>
            <div className="space-x-3 mt-4">
              <button 
                onClick={() =>{
                setAreaType("sèche"),
                setFormData({ ...formData, area_type: "sèche" })}}
              className={`px-4 py-2 text-white rounded
                    ${areaType === "sèche"
                      ? "bg-amber-700 ring-4 ring-amber-300"
                      : "bg-amber-600"}
              `}>
                Sèche
              </button>
              <button
                onClick={() =>{
                setAreaType("humide"),
                setFormData({ ...formData, area_type: "humide" })} }
                className={`px-4 py-2 text-white rounded
                    ${areaType === "humide"
                      ? "bg-green-200 ring-4 ring-green-400"
                      : "bg-green-300"}
              `}>
                Humide
              </button>
              <button 
                onClick={() =>{
                setAreaType("inondable"),
                setFormData({ ...formData, area_type: "inondable" })}}
                className={`px-4 py-2 text-white rounded
                    ${areaType === "inondable"
                      ? "bg-purple-400 ring-4 ring-purple-600"
                      : "bg-purple-500"}
              `}>
                inondable
              </button>
            </div>
          </>
        )}      

        {step === 4 && (
          <>
            <h3> Région / village ou ville ?</h3>
            <div className="space-x-3 mt-4">
              <button 
                  onClick={() =>{
                  setZoneType("rurale"),
                  setFormData({ ...formData, zone_type: "rurale" })}}
              className={`px-4 py-2 text-white rounded
                    ${zoneType === "rurale"
                      ? "bg-orange-300 ring-4 ring-amber-500"
                      : "bg-orange-400"}
              `}>
                Zone rurale
              </button>
              <button
                onClick={() =>{
                setZoneType("urbaine"),
                setFormData({ ...formData, zone_type: "urbaine" })}}
               className={`px-4 py-2 text-white rounded
                    ${zoneType === "urbaine"
                      ? "bg-pink-300 ring-4 ring-pink-500"
                      : "bg-pink-400"}
              `}>
                Zone urbaine
              </button>
            </div>
          </>
        )}  

        {step === 5 && (
          <>
            <h3> Coordonnées GPS</h3>
            <div className="space-x-3 mt-4">
              <input
                type="text"
                placeholder="Latitude"
                onChange={(e) =>
                  setFormData({ ...formData, latitude: e.target.value })
                }
                className="border-[1px] outline-none p-2 rounded w-40"
              />
              <input
                type="text"
                placeholder="Longitude"
                onChange={(e) =>
                    setFormData({ ...formData, longitude: e.target.value })
                  }
                className="border-[1px] outline-none p-2 rounded w-40 "
              />
            </div>
          </>
        )}                 
        

        {/* Boutons navigation */}
        <div className="flex justify-between mt-6">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="text-white p-2 rounded bg-amber-600 flex items-center gap-2"
            >
              <span className="text-2xl">←</span>
              <span>Retour </span>
            </button>
          )}

          {step < totalSteps && (
            <button
              disabled={!canGoNext()}
              onClick={() => setStep(step + 1)}
              className={`
                ${canGoNext() ? 'bg-green-600 text-white' : 'opacity-50 cursor-not-allowed'}
                bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2`}
            >
              <span>Suivant</span>
              <span className="text-2xl">→</span>
            </button>
          )}

          {step === totalSteps && (
            <Link to='/predict' className="bg-green-700 text-white px-4 py-2 rounded">
              Lancer la prédiction
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
export default Level1;