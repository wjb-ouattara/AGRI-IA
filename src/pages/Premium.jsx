import { Crown, Check, Zap, Mail, Package, TrendingUp, FileText, Users, Star } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Premium = () => {
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    sampleType: "sol",
    area: "",
    message: ""
  });

  const plans = [
    {
      id: "basic",
      name: "Analyse Unique",
      price: "299",
      period: "par échantillon",
      icon: Package,
      color: "from-blue-500 to-cyan-600",
      features: [
        "1 analyse complète de sol",
        "Rapport détaillé PDF",
        "Recommandations de cultures",
        "Conseils d'amélioration",
        "Support par email"
      ]
    },
    {
      id: "pro",
      name: "Suivi Trimestriel",
      price: "899",
      period: "par trimestre",
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-600",
      popular: true,
      features: [
        "4 analyses de sol (1/mois)",
        "Rapports détaillés PDF",
        "Suivi de l'évolution",
        "Recommandations personnalisées",
        "Calendrier de plantation",
        "Support prioritaire",
        "Consultation téléphonique"
      ]
    },
    {
      id: "enterprise",
      name: "Coopérative",
      price: "2499",
      period: "par an",
      icon: Users,
      color: "from-purple-500 to-pink-600",
      features: [
        "Analyses illimitées",
        "Rapports personnalisés",
        "Dashboard en temps réel",
        "Formation de l'équipe",
        "Support 24/7",
        "Visite sur site",
        "API dédiée",
        "Conseiller agronome dédié"
      ]
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logique d'envoi du formulaire
    alert("Demande envoyée ! Nous vous contacterons sous 24h.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-orange-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Crown className="w-4 h-4" />
            Offre Premium
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Passez au Niveau Supérieur
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Envoyez-nous vos échantillons de sol et recevez une analyse professionnelle complète
          </p>
        </div>

        {/* Plans de tarification */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                plan.popular ? "border-4 border-amber-400 transform md:scale-105" : "border-2 border-gray-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-2 text-sm font-bold rounded-bl-xl">
                  ⭐ POPULAIRE
                </div>
              )}

              <div className={`bg-gradient-to-br ${plan.color} p-8 text-white`}>
                <plan.icon className="w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className="text-xl">DH</span>
                </div>
                <p className="text-white/80 mt-2">{plan.period}</p>
              </div>

              <div className="p-8">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="bg-emerald-100 rounded-full p-1 mt-0.5 flex-shrink-0">
                        <Check className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                    selectedPlan === plan.id
                      ? `bg-gradient-to-r ${plan.color} text-white shadow-lg`
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {selectedPlan === plan.id ? "Plan Sélectionné ✓" : "Choisir ce Plan"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Comment ça marche */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Comment Ça Marche ?</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                icon: "📝",
                title: "Commandez",
                desc: "Remplissez le formulaire ci-dessous"
              },
              {
                step: "2",
                icon: "📦",
                title: "Envoyez",
                desc: "Envoyez votre échantillon de sol (500g minimum)"
              },
              {
                step: "3",
                icon: "🔬",
                title: "Analyse",
                desc: "Notre laboratoire analyse votre sol (3-5 jours)"
              },
              {
                step: "4",
                icon: "📊",
                title: "Recevez",
                desc: "Rapport détaillé par email et conseils personnalisés"
              }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <div className="text-5xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Formulaire de commande */}
        <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white mb-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-2 text-center">Commandez Votre Analyse Premium</h2>
            <p className="text-emerald-100 text-center mb-8">
              Remplissez le formulaire et nous vous contacterons pour finaliser votre commande
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Nom Complet *</label>
                  <input
                    type="text"
                    required
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white placeholder-white/60 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white placeholder-white/60 focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Téléphone *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+212 6XX XXX XXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white placeholder-white/60 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Superficie (hectares)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 5"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white placeholder-white/60 focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Adresse Complète *</label>
                <input
                  type="text"
                  required
                  placeholder="Adresse pour l'envoi du kit de prélèvement"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white placeholder-white/60 focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Type d'Échantillon</label>
                <select
                  value={formData.sampleType}
                  onChange={(e) => setFormData({ ...formData, sampleType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white focus:border-white focus:outline-none"
                >
                  <option value="sol" className="text-gray-900">Échantillon de sol</option>
                  <option value="eau" className="text-gray-900">Échantillon d'eau d'irrigation</option>
                  <option value="both" className="text-gray-900">Sol + Eau</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Message / Besoins Spécifiques</label>
                <textarea
                  rows="4"
                  placeholder="Décrivez votre situation, vos cultures actuelles, vos objectifs..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white placeholder-white/60 focus:border-white focus:outline-none resize-none"
                ></textarea>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/30 rounded-xl p-4">
                <p className="text-sm text-emerald-100">
                  <strong>Plan sélectionné :</strong> {plans.find(p => p.id === selectedPlan)?.name} - {plans.find(p => p.id === selectedPlan)?.price} DH
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-emerald-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2"
              >
                <Crown className="w-6 h-6" />
                Envoyer la Demande
              </button>

              <p className="text-center text-sm text-emerald-100">
                * Nous vous contacterons sous 24h pour confirmer votre commande
              </p>
            </form>
          </div>
        </div>

        {/* Ce qui est inclus */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Ce Que Vous Recevrez</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Rapport Détaillé</h3>
                <p className="text-gray-600">
                  Analyse complète de tous les paramètres : pH, NPK, micronutriments, matière organique, texture, capacité de rétention d'eau, etc.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Recommandations IA</h3>
                <p className="text-gray-600">
                  Prédictions des meilleures cultures adaptées à votre sol avec estimations de rendement et conseils d'optimisation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Plan d'Action</h3>
                <p className="text-gray-600">
                  Calendrier de fertilisation, irrigation, et amélioration du sol personnalisé selon vos objectifs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-3 rounded-lg flex-shrink-0">
                <Star className="w-8 h-8 text-amber-600" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Support Expert</h3>
                <p className="text-gray-600">
                  Accès direct à nos agronomes pour toutes vos questions et un suivi personnalisé de vos cultures.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Témoignages */}
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Ce Que Disent Nos Clients</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Ahmed M.",
                location: "Meknès",
                text: "Grâce à SmartAgri Premium, j'ai augmenté mon rendement de 40% en une saison. L'analyse était très précise !",
                rating: 5
              },
              {
                name: "Fatima K.",
                location: "Marrakech",
                text: "Le rapport détaillé m'a permis de comprendre exactement ce qui manquait à mon sol. Service excellent !",
                rating: 5
              },
              {
                name: "Cooperative Al-Baraka",
                location: "Fès",
                text: "Le plan Enterprise nous a fait économiser des milliers de DH en optimisant nos cultures. Hautement recommandé !",
                rating: 5
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;