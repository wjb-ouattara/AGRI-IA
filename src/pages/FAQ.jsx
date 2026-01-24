import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle, Search } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const faqCategories = [
    {
      category: "Général",
      questions: [
        {
          question: "Qu'est-ce que SmartAgri ?",
          answer: "SmartAgri est une plateforme d'intelligence artificielle qui aide les agriculteurs à optimiser leurs cultures en prédisant les cultures les mieux adaptées à leur sol, même sans analyse de laboratoire coûteuse."
        },
        {
          question: "Comment fonctionne la prédiction par IA ?",
          answer: "Notre système utilise des algorithmes de Machine Learning entraînés sur des milliers de données agricoles. En fonction des informations que vous fournissez (type de sol, climat, etc.), notre IA compare votre situation avec des cas similaires et prédit les cultures optimales avec un taux de précision de 98%."
        },
        {
          question: "SmartAgri est-il gratuit ?",
          answer: "Oui ! Les niveaux 1 et 2 sont totalement gratuits. Le niveau 3 et l'offre Premium sont payants car ils incluent des analyses de laboratoire professionnelles et un suivi personnalisé."
        },
        {
          question: "Dans quels pays SmartAgri est-il disponible ?",
          answer: "Actuellement, SmartAgri est disponible principalement au Maroc, mais nous travaillons à étendre nos services à toute l'Afrique du Nord et de l'Ouest."
        }
      ]
    },
    {
      category: "Utilisation",
      questions: [
        {
          question: "Quelle est la différence entre les 3 niveaux ?",
          answer: "Niveau 1: Questions simples sans données techniques (gratuit). Niveau 2: Nécessite des données agricoles partielles comme pH, NPK (gratuit). Niveau 3: Analyse complète avec toutes les données de laboratoire (gratuit en ligne, payant pour analyse physique)."
        },
        {
          question: "Dois-je connaître la composition exacte de mon sol ?",
          answer: "Non ! C'est justement l'avantage de SmartAgri. Le Niveau 1 ne nécessite aucune donnée technique, juste des observations simples sur votre terrain (type de sol, rétention d'eau, etc.)."
        },
        {
          question: "Combien de temps prend une analyse ?",
          answer: "L'analyse en ligne est instantanée (2-3 minutes). Pour l'offre Premium avec échantillon physique, comptez 3-5 jours pour l'analyse de laboratoire."
        },
        {
          question: "Puis-je sauvegarder mes résultats ?",
          answer: "Oui, tous vos résultats sont automatiquement sauvegardés dans votre tableau de bord. Vous pouvez les télécharger en PDF à tout moment."
        },
        {
          question: "Les recommandations sont-elles adaptées à ma région ?",
          answer: "Absolument ! Notre IA prend en compte votre localisation GPS, le climat local et les spécificités régionales pour des recommandations ultra-personnalisées."
        }
      ]
    },
    {
      category: "Précision & Fiabilité",
      questions: [
        {
          question: "Quelle est la précision des prédictions ?",
          answer: "Notre modèle d'IA atteint un taux de précision de 98% grâce à l'entraînement sur plus de 50 000 cas réels. Plus vous fournissez de données précises, plus les recommandations sont fiables."
        },
        {
          question: "Les résultats sont-ils garantis ?",
          answer: "Nos prédictions sont basées sur des données scientifiques et l'expérience de milliers d'agriculteurs. Cependant, l'agriculture dépend aussi de facteurs imprévisibles (météo, parasites). Nous recommandons de suivre nos conseils en complément de votre propre expérience."
        },
        {
          question: "SmartAgri remplace-t-il un agronome ?",
          answer: "SmartAgri est un outil complémentaire, pas un remplacement. Il vous donne des recommandations basées sur l'IA, mais pour des situations complexes, nous recommandons toujours de consulter un agronome. Notre offre Premium inclut d'ailleurs l'accès à des experts."
        }
      ]
    },
    {
      category: "Premium & Paiement",
      questions: [
        {
          question: "Comment fonctionne l'offre Premium ?",
          answer: "Vous commandez en ligne, nous vous envoyons un kit de prélèvement, vous nous renvoyez votre échantillon de sol (500g minimum), et nous réalisons une analyse complète en laboratoire avec rapport détaillé et conseils personnalisés."
        },
        {
          question: "Quels sont les modes de paiement acceptés ?",
          answer: "Nous acceptons les cartes bancaires, les virements bancaires, et le paiement à la livraison pour certaines régions du Maroc."
        },
        {
          question: "Puis-je annuler mon abonnement Premium ?",
          answer: "Oui, vous pouvez annuler à tout moment. Pour les forfaits trimestriels et annuels, le remboursement est calculé au prorata des mois restants."
        },
        {
          question: "Y a-t-il des réductions pour les coopératives ?",
          answer: "Oui ! Nous proposons des tarifs spéciaux pour les coopératives et groupements d'agriculteurs. Contactez-nous pour un devis personnalisé."
        }
      ]
    },
    {
      category: "Technique",
      questions: [
        {
          question: "Comment prélever un échantillon de sol ?",
          answer: "Prélevez 5-6 échantillons à différents endroits de votre parcelle, à 20cm de profondeur. Mélangez-les pour obtenir un échantillon représentatif de 500g. Évitez les zones atypiques (bordures, tas de compost, etc.)."
        },
        {
          question: "À quelle fréquence analyser mon sol ?",
          answer: "Nous recommandons une analyse complète tous les 3-4 ans, et un suivi annuel des paramètres principaux (pH, NPK) pour ajuster la fertilisation."
        },
        {
          question: "Que faire si mes résultats sont mauvais ?",
          answer: "Ne vous inquiétez pas ! Nous fournissons toujours un plan d'amélioration détaillé avec les amendements nécessaires, les cultures d'engrais vert à utiliser, et un calendrier de fertilisation."
        },
        {
          question: "SmartAgri fonctionne-t-il hors ligne ?",
          answer: "Non, une connexion internet est nécessaire pour accéder à notre IA. Cependant, vous pouvez télécharger vos rapports en PDF pour consultation hors ligne."
        }
      ]
    }
  ];

  const allQuestions = faqCategories.flatMap(cat => 
    cat.questions.map(q => ({ ...q, category: cat.category }))
  );

  const filteredQuestions = allQuestions.filter(q =>
    q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-pink-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <HelpCircle className="w-4 h-4 inline mr-2" />
            Centre d'Aide
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Questions Fréquentes
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trouvez rapidement les réponses à vos questions sur SmartAgri
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none text-lg"
            />
          </div>
        </div>

        {/* FAQ by Category */}
        {!searchQuery ? (
          <div className="space-y-8">
            {faqCategories.map((category, catIndex) => (
              <div key={catIndex} className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="bg-gradient-to-br from-purple-500 to-pink-600 text-white w-10 h-10 rounded-lg flex items-center justify-center">
                    {catIndex + 1}
                  </span>
                  {category.category}
                </h2>

                <div className="space-y-4">
                  {category.questions.map((faq, qIndex) => {
                    const globalIndex = faqCategories
                      .slice(0, catIndex)
                      .reduce((acc, cat) => acc + cat.questions.length, 0) + qIndex;
                    
                    return (
                      <div
                        key={qIndex}
                        className="border-2 border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:border-purple-300"
                      >
                        <button
                          onClick={() => toggleQuestion(globalIndex)}
                          className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-semibold text-gray-900 text-lg pr-4">
                            {faq.question}
                          </span>
                          {openIndex === globalIndex ? (
                            <ChevronUp className="w-6 h-6 text-purple-600 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                          )}
                        </button>

                        {openIndex === globalIndex && (
                          <div className="px-6 pb-6 bg-purple-50">
                            <p className="text-gray-700 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Search Results
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {filteredQuestions.length} résultat(s) trouvé(s)
            </h2>

            {filteredQuestions.length > 0 ? (
              <div className="space-y-4">
                {filteredQuestions.map((faq, index) => (
                  <div
                    key={index}
                    className="border-2 border-gray-200 rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => toggleQuestion(index)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-1 pr-4">
                        <span className="text-xs font-semibold text-purple-600 mb-2 block">
                          {faq.category}
                        </span>
                        <span className="font-semibold text-gray-900 text-lg">
                          {faq.question}
                        </span>
                      </div>
                      {openIndex === index ? (
                        <ChevronUp className="w-6 h-6 text-purple-600 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                      )}
                    </button>

                    {openIndex === index && (
                      <div className="px-6 pb-6 bg-purple-50">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600">
                  Aucune question trouvée pour "{searchQuery}"
                </p>
              </div>
            )}
          </div>
        )}

        {/* Contact Section */}
        <div className="mt-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Vous ne trouvez pas votre réponse ?</h3>
          <p className="text-purple-100 mb-8 text-lg">
            Notre équipe est là pour vous aider !
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            
            <a  href="mailto:contact@smartagri.com"
              className="bg-white text-purple-700 px-8 py-4 rounded-xl font-bold hover:bg-purple-50 transition-colors"
            >
              📧 Nous Contacter
            </a>
            
             <a href="tel:+212600000000"
              className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/30 transition-colors" 
              >
              📞 Appeler
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;