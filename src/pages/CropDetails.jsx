import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Droplets, Sun, Thermometer, Sprout, Calendar, TrendingUp, AlertCircle, CheckCircle, Leaf } from "lucide-react";

const CropDetails = () => {
  const { cropName } = useParams();

  // Base de données des cultures (à remplacer par une API)
  const cropsDatabase = {
    maïs: {
      name: "Maïs",
      icon: "🌽",
      scientificName: "Zea mays",
      family: "Poacées",
      description: "Le maïs est une céréale tropicale très productive, cultivée dans le monde entier pour l'alimentation humaine et animale.",
      image: "https://images.unsplash.com/photo-1603042797002-e33d2b93d18b?w=800",
      
      requirements: {
        climate: {
          temperature: "18-32°C",
          rainfall: "500-800 mm/an",
          sunlight: "Plein soleil (6-8h/jour)"
        },
        soil: {
          type: "Limoneux à argileux",
          ph: "5.8 - 7.0",
          drainage: "Bon drainage requis"
        }
      },

      cultivation: {
        plantingSeason: "Mars à Mai",
        harvestSeason: "Septembre à Novembre",
        growthDuration: "90-120 jours",
        spacing: "75 cm entre rangs, 20-25 cm entre plants",
        depth: "3-5 cm"
      },

      soilNeeds: {
        nitrogen: "Élevé (150-200 kg/ha)",
        phosphorus: "Moyen (60-80 kg/ha)",
        potassium: "Moyen (80-100 kg/ha)"
      },

      irrigation: {
        frequency: "Tous les 5-7 jours",
        criticalPeriods: [
          "Floraison (stade critique)",
          "Formation des grains",
          "Remplissage des grains"
        ],
        waterNeeds: "500-800 mm pendant le cycle"
      },

      yield: {
        average: "6-8 tonnes/ha",
        optimal: "10-12 tonnes/ha",
        factors: [
          "Variété utilisée",
          "Qualité du sol",
          "Irrigation adéquate",
          "Contrôle des maladies"
        ]
      },

      pests: [
        {
          name: "Pyrale du maïs",
          solution: "Rotation des cultures, lutte biologique",
          severity: "Élevée"
        },
        {
          name: "Vers gris",
          solution: "Labour profond, traitement des semences",
          severity: "Moyenne"
        },
        {
          name: "Pucerons",
          solution: "Prédateurs naturels, savon insecticide",
          severity: "Faible"
        }
      ],

      diseases: [
        {
          name: "Helminthosporiose",
          symptoms: "Taches foliaires allongées",
          prevention: "Variétés résistantes, rotation",
          severity: "Moyenne"
        },
        {
          name: "Charbon du maïs",
          symptoms: "Tumeurs sur épis et tiges",
          prevention: "Semences saines, élimination des plants infectés",
          severity: "Élevée"
        }
      ],

      tips: [
        "Éviter les sols trop compacts",
        "Fertiliser au moment du semis et au stade 6-8 feuilles",
        "Contrôler les mauvaises herbes tôt",
        "Récolter quand l'humidité du grain est à 25-30%",
        "Rotation avec légumineuses recommandée"
      ],

      economics: {
        costPerHa: "15,000 - 20,000 DH",
        pricePerKg: "2.5 - 3.5 DH",
        profitability: "Élevée",
        marketDemand: "Très forte"
      }
    },

    blé: {
      name: "Blé",
      icon: "🌾",
      scientificName: "Triticum aestivum",
      family: "Poacées",
      description: "Le blé est la céréale la plus cultivée au monde, base de l'alimentation humaine.",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800",
      
      requirements: {
        climate: {
          temperature: "12-25°C",
          rainfall: "400-600 mm/an",
          sunlight: "Plein soleil"
        },
        soil: {
          type: "Limoneux",
          ph: "6.0 - 7.5",
          drainage: "Moyen à bon"
        }
      },

      cultivation: {
        plantingSeason: "Novembre à Décembre",
        harvestSeason: "Mai à Juin",
        growthDuration: "150-180 jours",
        spacing: "15-20 cm entre rangs",
        depth: "3-4 cm"
      },

      soilNeeds: {
        nitrogen: "Moyen (100-150 kg/ha)",
        phosphorus: "Moyen (50-70 kg/ha)",
        potassium: "Faible (40-60 kg/ha)"
      },

      irrigation: {
        frequency: "Tous les 10-15 jours",
        criticalPeriods: [
          "Tallage",
          "Montaison",
          "Épiaison-floraison"
        ],
        waterNeeds: "400-600 mm pendant le cycle"
      },

      yield: {
        average: "4-5 tonnes/ha",
        optimal: "7-9 tonnes/ha",
        factors: [
          "Préparation du sol",
          "Date de semis",
          "Fertilisation équilibrée",
          "Variété adaptée"
        ]
      },

      pests: [
        {
          name: "Pucerons des céréales",
          solution: "Prédateurs naturels, traitement si nécessaire",
          severity: "Moyenne"
        },
        {
          name: "Criquet",
          solution: "Surveillance, traitement précoce",
          severity: "Variable"
        }
      ],

      diseases: [
        {
          name: "Rouille",
          symptoms: "Pustules orangées sur feuilles",
          prevention: "Variétés résistantes, traitement fongicide",
          severity: "Élevée"
        },
        {
          name: "Septoriose",
          symptoms: "Taches brunes sur feuilles",
          prevention: "Rotation, élimination des résidus",
          severity: "Moyenne"
        }
      ],

      tips: [
        "Respecter la date de semis optimale",
        "Éviter les sols trop acides",
        "Désherbage précoce essentiel",
        "Surveiller l'apparition des maladies",
        "Rotation de 3-4 ans recommandée"
      ],

      economics: {
        costPerHa: "10,000 - 15,000 DH",
        pricePerKg: "2.8 - 3.2 DH",
        profitability: "Moyenne à élevée",
        marketDemand: "Très forte"
      }
    },

    riz: {
      name: "Riz",
      icon: "🌾",
      scientificName: "Oryza sativa",
      family: "Poacées",
      description: "Le riz est la principale culture vivrière alimentant plus de la moitié de la population mondiale.",
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800",
      
      requirements: {
        climate: {
          temperature: "20-35°C",
          rainfall: "1000-2000 mm/an",
          sunlight: "Plein soleil"
        },
        soil: {
          type: "Argileux lourd",
          ph: "5.5 - 7.0",
          drainage: "Faible (retient l'eau)"
        }
      },

      cultivation: {
        plantingSeason: "Avril à Juin",
        harvestSeason: "Septembre à Novembre",
        growthDuration: "120-150 jours",
        spacing: "20 cm entre rangs, 10 cm entre plants",
        depth: "2-3 cm"
      },

      soilNeeds: {
        nitrogen: "Très élevé (120-180 kg/ha)",
        phosphorus: "Moyen (40-60 kg/ha)",
        potassium: "Moyen (60-80 kg/ha)"
      },

      irrigation: {
        frequency: "Submersion continue",
        criticalPeriods: [
          "Tallage (5-10 cm d'eau)",
          "Floraison (10-15 cm d'eau)",
          "Maturation (drainage progressif)"
        ],
        waterNeeds: "1500-2000 mm pendant le cycle"
      },

      yield: {
        average: "5-6 tonnes/ha",
        optimal: "8-10 tonnes/ha",
        factors: [
          "Maîtrise de l'eau",
          "Fertilisation azotée",
          "Repiquage en temps voulu",
          "Contrôle des mauvaises herbes"
        ]
      },

      pests: [
        {
          name: "Foreur de tige",
          solution: "Gestion de l'eau, pièges lumineux",
          severity: "Élevée"
        },
        {
          name: "Punaise du riz",
          solution: "Drainage temporaire, insecticides naturels",
          severity: "Moyenne"
        }
      ],

      diseases: [
        {
          name: "Pyriculariose",
          symptoms: "Taches en forme de losange sur feuilles",
          prevention: "Variétés résistantes, gestion de l'azote",
          severity: "Très élevée"
        },
        {
          name: "Helminthosporiose",
          symptoms: "Taches brunes rondes",
          prevention: "Rotation, variétés résistantes",
          severity: "Moyenne"
        }
      ],

      tips: [
        "Nécessite une rizière inondable",
        "Repiquage à 20-25 jours après semis",
        "Maintenir 5-10 cm d'eau pendant la croissance",
        "Drainage 15 jours avant récolte",
        "Contrôle des adventices aquatiques crucial"
      ],

      economics: {
        costPerHa: "20,000 - 30,000 DH",
        pricePerKg: "4.0 - 5.0 DH",
        profitability: "Élevée",
        marketDemand: "Très forte"
      }
    },

    tomate: {
      name: "Tomate",
      icon: "🍅",
      scientificName: "Solanum lycopersicum",
      family: "Solanacées",
      description: "La tomate est le légume-fruit le plus cultivé au monde, appréciée pour sa polyvalence culinaire.",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800",
      
      requirements: {
        climate: {
          temperature: "18-28°C",
          rainfall: "600-1000 mm/an",
          sunlight: "Plein soleil (6-8h/jour)"
        },
        soil: {
          type: "Limoneux riche",
          ph: "6.0 - 7.0",
          drainage: "Excellent"
        }
      },

      cultivation: {
        plantingSeason: "Mars à Mai (plein champ)",
        harvestSeason: "Juin à Octobre",
        growthDuration: "90-120 jours",
        spacing: "50-60 cm entre rangs, 40-50 cm entre plants",
        depth: "Transplantation à 10-15 cm"
      },

      soilNeeds: {
        nitrogen: "Élevé (150-200 kg/ha)",
        phosphorus: "Élevé (80-100 kg/ha)",
        potassium: "Très élevé (200-250 kg/ha)"
      },

      irrigation: {
        frequency: "Tous les 2-3 jours",
        criticalPeriods: [
          "Après transplantation",
          "Floraison",
          "Grossissement des fruits"
        ],
        waterNeeds: "600-800 mm pendant le cycle"
      },

      yield: {
        average: "40-50 tonnes/ha",
        optimal: "70-100 tonnes/ha",
        factors: [
          "Variété (déterminée vs indéterminée)",
          "Irrigation goutte-à-goutte",
          "Tuteurage et taille",
          "Protection contre maladies"
        ]
      },

      pests: [
        {
          name: "Aleurodes (mouches blanches)",
          solution: "Pièges jaunes, savon insecticide",
          severity: "Élevée"
        },
        {
          name: "Noctuelle de la tomate",
          solution: "Bacillus thuringiensis, ramassage manuel",
          severity: "Très élevée"
        },
        {
          name: "Pucerons",
          solution: "Coccinelles, jet d'eau",
          severity: "Moyenne"
        }
      ],

      diseases: [
        {
          name: "Mildiou",
          symptoms: "Taches brunes sur feuilles et fruits",
          prevention: "Éviter humidité foliaire, cuivre préventif",
          severity: "Très élevée"
        },
        {
          name: "Oïdium",
          symptoms: "Poudre blanche sur feuilles",
          prevention: "Aération, soufre",
          severity: "Moyenne"
        },
        {
          name: "Fusariose",
          symptoms: "Flétrissement, jaunissement unilatéral",
          prevention: "Rotation, variétés résistantes",
          severity: "Élevée"
        }
      ],

      tips: [
        "Tuteurer les plants dès la plantation",
        "Tailler les gourmands régulièrement",
        "Pailler le sol pour conserver l'humidité",
        "Arroser au pied, jamais le feuillage",
        "Rotation de 4 ans avec non-solanacées",
        "Apport de calcium contre nécrose apicale"
      ],

      economics: {
        costPerHa: "40,000 - 60,000 DH",
        pricePerKg: "2.0 - 6.0 DH (selon saison)",
        profitability: "Très élevée",
        marketDemand: "Très forte"
      }
    }
  };

  const crop = cropsDatabase[cropName?.toLowerCase()] || cropsDatabase["maïs"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-emerald-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link 
          to="/predict"
          className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Retour aux résultats
        </Link>

        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-8">
          <div className="relative h-64 md:h-96">
            <img 
              src={crop.image} 
              alt={crop.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-7xl">{crop.icon}</span>
                <div>
                  <h1 className="text-5xl font-bold mb-2">{crop.name}</h1>
                  <p className="text-xl text-gray-200 italic">{crop.scientificName}</p>
                  <p className="text-gray-300">Famille: {crop.family}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <p className="text-lg text-gray-700 leading-relaxed">{crop.description}</p>
          </div>
        </div>

        {/* Requirements Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Climate Requirements */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl">
                <Sun className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Exigences Climatiques</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Thermometer className="w-5 h-5 text-red-500 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Température</p>
                  <p className="text-gray-600">{crop.requirements.climate.temperature}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Droplets className="w-5 h-5 text-blue-500 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Pluviométrie</p>
                  <p className="text-gray-600">{crop.requirements.climate.rainfall}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sun className="w-5 h-5 text-amber-500 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Ensoleillement</p>
                  <p className="text-gray-600">{crop.requirements.climate.sunlight}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Soil Requirements */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-3 rounded-xl">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Exigences du Sol</h2>
            </div>

            <div className="space-y-4">
              <div>
                <p className="font-semibold text-gray-900 mb-1">Type de Sol</p>
                <p className="text-gray-600">{crop.requirements.soil.type}</p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">pH Optimal</p>
                <p className="text-gray-600">{crop.requirements.soil.ph}</p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">Drainage</p>
                <p className="text-gray-600">{crop.requirements.soil.drainage}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Cultivation Calendar */}
        <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl shadow-2xl p-8 text-white mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="w-8 h-8" />
            <h2 className="text-3xl font-bold">Calendrier Cultural</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <p className="text-emerald-100 text-sm mb-2">Semis/Plantation</p>
              <p className="text-xl font-bold">{crop.cultivation.plantingSeason}</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <p className="text-emerald-100 text-sm mb-2">Récolte</p>
              <p className="text-xl font-bold">{crop.cultivation.harvestSeason}</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <p className="text-emerald-100 text-sm mb-2">Durée du Cycle</p>
              <p className="text-xl font-bold">{crop.cultivation.growthDuration}</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <p className="text-emerald-100 text-sm mb-2">Espacement</p>
              <p className="text-xl font-bold">{crop.cultivation.spacing}</p>
            </div>
          </div>
        </div>

        {/* Nutrition & Irrigation */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Soil Nutrition */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl">
                <Sprout className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Besoins Nutritifs (NPK)</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">N</span>
                  <span className="font-semibold text-gray-900">Azote</span>
                </div>
                <span className="text-green-700 font-bold">{crop.soilNeeds.nitrogen}</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">P</span>
                  <span className="font-semibold text-gray-900">Phosphore</span>
                </div>
                <span className="text-purple-700 font-bold">{crop.soilNeeds.phosphorus}</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="bg-orange-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">K</span>
                  <span className="font-semibold text-gray-900">Potassium</span>
                </div>
                <span className="text-orange-700 font-bold">{crop.soilNeeds.potassium}</span>
              </div>
            </div>
          </div>

          {/* Irrigation */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl">
                <Droplets className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Gestion de l'Irrigation</h2>
            </div>

            <div className="space-y-4">
              <div>
                <p className="font-semibold text-gray-900 mb-2">Fréquence</p>
                <p className="text-gray-600">{crop.irrigation.frequency}</p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-2">Périodes Critiques</p>
                <ul className="space-y-2">
                  {crop.irrigation.criticalPeriods.map((period, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-600">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      {period}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-2">Besoins en Eau</p>
                <p className="text-gray-600">{crop.irrigation.waterNeeds}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Yield Information */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-3 rounded-xl">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Rendement Potentiel</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-6">
            <div className="text-center p-6 bg-amber-50 rounded-xl">
              <p className="text-gray-600 mb-2">Rendement Moyen</p>
              <p className="text-4xl font-bold text-amber-600">{crop.yield.average}</p>
            </div>

            <div className="text-center p-6 bg-emerald-50 rounded-xl">
              <p className="text-gray-600 mb-2">Rendement Optimal</p>
              <p className="text-4xl font-bold text-emerald-600">{crop.yield.optimal}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <p className="font-semibold text-gray-900 mb-3">Facteurs Influençant le Rendement</p>
            <ul className="grid md:grid-cols-2 gap-2">
              {crop.yield.factors.map((factor, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  {factor}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pests & Diseases */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Pests */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-red-500 to-pink-600 p-3 rounded-xl">
                <AlertCircle className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Ravageurs Principaux</h2>
            </div>

            <div className="space-y-4">
              {crop.pests.map((pest, idx) => (
                <div key={idx} className="border-l-4 border-red-500 bg-red-50 p-4 rounded-r-xl">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-bold text-gray-900">{pest.name}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      pest.severity === "Élevée" ? "bg-red-200 text-red-800" :
                      pest.severity === "Moyenne" ? "bg-orange-200 text-orange-800" :
                      "bg-yellow-200 text-yellow-800"
                    }`}>
                      {pest.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700"><strong>Solution:</strong> {pest.solution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Diseases */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-3 rounded-xl">
                <AlertCircle className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Maladies Courantes</h2>
            </div>

            <div className="space-y-4">
              {crop.diseases.map((disease, idx) => (
                <div key={idx} className="border-l-4 border-purple-500 bg-purple-50 p-4 rounded-r-xl">
                  <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-gray-900">{disease.name}</h4>

                      <span
                        className={`text-xs px-2 py-1 rounded-full font-semibold ${
                          disease.severity === "Très élevée" || disease.severity === "Élevée"
                            ? "bg-red-200 text-red-800"
                            : "bg-orange-200 text-orange-800"
                        }`}
                      >
                        {disease.severity}
                      </span>
                    </div>

                    <p className="text-sm text-gray-700 mb-1">
                      <strong>Symptômes:</strong> {disease.symptoms}
                    </p>

                    <p className="text-sm text-gray-700">
                      <strong>Prévention:</strong> {disease.prevention}
                    </p>

                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Tips & Best Practices */}
          <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl shadow-2xl p-8 text-white mb-8">
            <h2 className="text-3xl font-bold mb-6">💡 Conseils Pratiques</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {crop.tips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <p>{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Economic Information */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-xl">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Aspect Économique</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <p className="text-gray-600 text-sm mb-2">Coût/Hectare</p>
                <p className="text-2xl font-bold text-blue-600">{crop.economics.costPerHa}</p>
              </div>

              <div className="text-center p-6 bg-green-50 rounded-xl">
                <p className="text-gray-600 text-sm mb-2">Prix/Kg</p>
                <p className="text-2xl font-bold text-green-600">{crop.economics.pricePerKg}</p>
              </div>

              <div className="text-center p-6 bg-purple-50 rounded-xl">
                <p className="text-gray-600 text-sm mb-2">Rentabilité</p>
                <p className="text-2xl font-bold text-purple-600">{crop.economics.profitability}</p>
              </div>

              <div className="text-center p-6 bg-amber-50 rounded-xl">
                <p className="text-gray-600 text-sm mb-2">Demande Marché</p>
                <p className="text-2xl font-bold text-amber-600">{crop.economics.marketDemand}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
);
};
export default CropDetails;