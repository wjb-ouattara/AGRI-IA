import { useState } from "react";
import { Link } from "react-router-dom";
import { BarChart3, Calendar, FileText, TrendingUp, Sprout, AlertCircle, Download, Eye } from "lucide-react";

const Dashboard = () => {
  const [analyses] = useState([
    {
      id: 1,
      date: "2025-01-15",
      level: "Niveau 1",
      topCrop: "Maïs",
      score: 92,
      status: "completed"
    },
    {
      id: 2,
      date: "2025-01-10",
      level: "Niveau 2",
      topCrop: "Tomate",
      score: 88,
      status: "completed"
    },
    {
      id: 3,
      date: "2025-01-05",
      level: "Niveau 1",
      topCrop: "Blé",
      score: 75,
      status: "completed"
    }
  ]);

  const stats = {
    totalAnalyses: 12,
    averageScore: 85,
    topCrop: "Maïs",
    lastAnalysis: "15 Jan 2025"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-emerald-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tableau de Bord
          </h1>
          <p className="text-xl text-gray-600">
            Suivez l'historique de vos analyses et vos progrès
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl shadow-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <BarChart3 className="w-10 h-10" />
              <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">Total</span>
            </div>
            <p className="text-4xl font-bold mb-2">{stats.totalAnalyses}</p>
            <p className="text-blue-100">Analyses Réalisées</p>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-10 h-10" />
              <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">Moy.</span>
            </div>
            <p className="text-4xl font-bold mb-2">{stats.averageScore}%</p>
            <p className="text-emerald-100">Score Moyen</p>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl shadow-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Sprout className="w-10 h-10" />
              <span className="text-4xl">🌽</span>
            </div>
            <p className="text-2xl font-bold mb-2">{stats.topCrop}</p>
            <p className="text-amber-100">Culture la Plus Recommandée</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="w-10 h-10" />
              <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">Récent</span>
            </div>
            <p className="text-2xl font-bold mb-2">{stats.lastAnalysis}</p>
            <p className="text-purple-100">Dernière Analyse</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Link 
            to="/level1"
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group"
          >
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Sprout className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Nouvelle Analyse</h3>
            <p className="text-gray-600">Commencer une analyse de sol</p>
          </Link>

          <Link 
            to="/technique"
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group"
          >
            <div className="bg-gradient-to-br from-blue-500 to-cyan-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Conseils Agricoles</h3>
            <p className="text-gray-600">Techniques et guides</p>
          </Link>

          <Link 
            to="/premium"
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group"
          >
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <span className="text-3xl">👑</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Passer à Premium</h3>
            <p className="text-gray-600">Analyses professionnelles</p>
          </Link>
        </div>

        {/* Recent Analyses */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Historique des Analyses</h2>
            <button className="text-emerald-600 hover:text-emerald-700 font-semibold">
              Voir tout
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 font-bold text-gray-900">Date</th>
                  <th className="text-left py-4 px-4 font-bold text-gray-900">Niveau</th>
                  <th className="text-left py-4 px-4 font-bold text-gray-900">Culture Recommandée</th>
                  <th className="text-left py-4 px-4 font-bold text-gray-900">Score</th>
                  <th className="text-left py-4 px-4 font-bold text-gray-900">Statut</th>
                  <th className="text-left py-4 px-4 font-bold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {analyses.map((analysis) => (
                  <tr key={analysis.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4 text-gray-700">{analysis.date}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        analysis.level === "Niveau 1" ? "bg-emerald-100 text-emerald-700" :
                        analysis.level === "Niveau 2" ? "bg-amber-100 text-amber-700" :
                        "bg-purple-100 text-purple-700"
                      }`}>
                        {analysis.level}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-semibold text-gray-900">{analysis.topCrop}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-emerald-600 h-2 rounded-full"
                            style={{ width: `${analysis.score}%` }}
                          ></div>
                        </div>
                        <span className="font-bold text-emerald-600">{analysis.score}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                        Terminé
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                          <Eye className="w-5 h-5" />
                        </button>
                        <button className="p-2 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-colors">
                          <Download className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="mt-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-xl p-8 border border-amber-200">
          <div className="flex items-start gap-4">
            <div className="bg-amber-500 p-3 rounded-xl">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Recommandations Saisonnières</h3>
              <p className="text-gray-700 mb-4">
                C'est le moment idéal pour planter des cultures de printemps ! Basé sur vos analyses précédentes, 
                nous recommandons le maïs et les tomates pour cette saison.
              </p>
              <Link 
                to="/technique"
                className="inline-block bg-amber-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-amber-600 transition-colors"
              >
                Voir le Calendrier Cultural
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;