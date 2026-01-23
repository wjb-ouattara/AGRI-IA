import { Heart, Users, Target, Zap, Mail, MapPin, Phone } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-pink-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            À Propos de SmartAgri
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Notre mission : Rendre l'agriculture intelligente accessible à tous
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <div className="flex items-start gap-4 mb-8">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-xl">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre Histoire</h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  SmartAgri est né d'une passion profonde pour l'agriculture et la technologie. Ayant grandi dans une famille d'agriculteurs, j'ai vu de mes propres yeux les défis quotidiens auxquels font face les paysans : manque d'accès aux analyses de sol, incertitude sur les cultures à planter, et rendements parfois décevants.
                </p>
                <p>
                  Aujourd'hui, avec mes compétences en informatique et en intelligence artificielle, j'ai décidé de créer une solution qui combine mon héritage agricole et mes connaissances technologiques. SmartAgri utilise l'IA pour démocratiser l'accès aux recommandations agricoles de qualité.
                </p>
                <p>
                  Notre objectif est simple : permettre à chaque agriculteur, qu'il soit petit paysan ou grande coopérative, d'optimiser ses cultures et d'améliorer ses rendements sans avoir besoin de laboratoires coûteux.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl shadow-xl p-8 text-white">
            <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Notre Mission</h3>
            <p className="text-emerald-50 leading-relaxed">
              Rendre l'agriculture de précision accessible à tous les agriculteurs, indépendamment de leurs moyens financiers, grâce à l'intelligence artificielle et au machine learning.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 text-white">
            <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Notre Vision</h3>
            <p className="text-purple-50 leading-relaxed">
              Devenir la référence mondiale en matière d'agriculture intelligente, en aidant des millions d'agriculteurs à maximiser leurs rendements tout en préservant l'environnement.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Nos Valeurs</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🌱",
                title: "Durabilité",
                desc: "Promouvoir des pratiques agricoles respectueuses de l'environnement"
              },
              {
                icon: "🤝",
                title: "Accessibilité",
                desc: "Rendre la technologie accessible à tous les agriculteurs"
              },
              {
                icon: "🎯",
                title: "Précision",
                desc: "Fournir des recommandations basées sur des données scientifiques"
              },
              {
                icon: "💡",
                title: "Innovation",
                desc: "Utiliser les dernières avancées en IA et ML"
              },
              {
                icon: "🌍",
                title: "Impact Social",
                desc: "Améliorer la vie des communautés agricoles"
              },
              {
                icon: "📚",
                title: "Éducation",
                desc: "Partager les connaissances et les meilleures pratiques"
              }
            ].map((value, idx) => (
              <div key={idx} className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl hover:shadow-lg transition-all duration-300">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white mb-12">
          <div className="flex items-center gap-4 mb-8">
            <Users className="w-12 h-12" />
            <h2 className="text-3xl font-bold">Notre Équipe</h2>
          </div>
          <p className="text-indigo-100 text-lg mb-8">
            SmartAgri est développé par une équipe passionnée de data scientists, ingénieurs agronomes et développeurs web, tous unis par la même vision : révolutionner l'agriculture grâce à la technologie.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">👨‍💻</div>
              <h4 className="font-bold text-lg mb-2">Développement</h4>
              <p className="text-sm text-indigo-100">Experts en IA & ML</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">🌾</div>
              <h4 className="font-bold text-lg mb-2">Agronomie</h4>
              <p className="text-sm text-indigo-100">Ingénieurs agronomes</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">📊</div>
              <h4 className="font-bold text-lg mb-2">Data Science</h4>
              <p className="text-sm text-indigo-100">Analystes de données</p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Contactez-Nous
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 p-3 rounded-lg">
                <Mail className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                <p className="text-gray-600">
                  wahonjeanbaptisteouattara954@gmail.com
                </p>
              </div>
            </div>

            {/* Téléphone */}
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Téléphone</h4>
                <p className="text-gray-600">+212 6XX XXX XXX</p>
              </div>
            </div>

            {/* Localisation */}
            <div className="flex items-start gap-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Localisation</h4>
                <p className="text-gray-600">Casablanca, Maroc</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;