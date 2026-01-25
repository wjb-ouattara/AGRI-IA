import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, Search, Tag } from "lucide-react";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "Tous", count: 12 },
    { id: "techniques", name: "Techniques", count: 5 },
    { id: "saison", name: "Calendrier", count: 3 },
    { id: "maladies", name: "Maladies", count: 4 }
  ];

  const articles = [
    {
      id: 1,
      title: "10 Techniques pour Améliorer la Fertilité de Votre Sol",
      excerpt: "Découvrez les méthodes naturelles et efficaces pour enrichir votre sol et maximiser vos rendements sans produits chimiques.",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800",
      category: "techniques",
      author: "Dr. Ahmed Bennani",
      date: "20 Janvier 2025",
      readTime: "8 min"
    },
    {
      id: 2,
      title: "Calendrier de Plantation pour la Saison Printemps 2025",
      excerpt: "Guide complet des cultures à planter au printemps selon votre région et type de sol.",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800",
      category: "saison",
      author: "Fatima El Amrani",
      date: "18 Janvier 2025",
      readTime: "6 min"
    },
    {
      id: 3,
      title: "Lutter Contre le Mildiou de la Tomate Naturellement",
      excerpt: "Méthodes biologiques et préventives pour protéger vos plants de tomates contre cette maladie dévastatrice.",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800",
      category: "maladies",
      author: "Youssef Alaoui",
      date: "15 Janvier 2025",
      readTime: "10 min"
    },
    {
      id: 4,
      title: "L'Irrigation Goutte-à-Goutte : Installation et Avantages",
      excerpt: "Tout ce que vous devez savoir sur cette technique d'irrigation économique et écologique.",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800",
      category: "techniques",
      author: "Mohamed Idrissi",
      date: "12 Janvier 2025",
      readTime: "7 min"
    },
    {
      id: 5,
      title: "Rotation des Cultures : Le Guide Complet",
      excerpt: "Apprenez à planifier une rotation efficace sur 4 ans pour maintenir la santé de votre sol.",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800",
      category: "techniques",
      author: "Amina Tazi",
      date: "10 Janvier 2025",
      readTime: "12 min"
    },
    {
      id: 6,
      title: "Reconnaître et Traiter les Carences Nutritives",
      excerpt: "Guide visuel pour identifier les carences en NPK et micronutriments chez vos plantes.",
      image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800",
      category: "maladies",
      author: "Hassan Berrada",
      date: "8 Janvier 2025",
      readTime: "9 min"
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-indigo-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Blog SmartAgri
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Guides, conseils et actualités pour réussir vos cultures
          </p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-12">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un article..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all duration-300 ${
                    selectedCategory === cat.id
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Article */}
        {filteredArticles.length > 0 && (
          <div className="mb-12">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="relative h-64 md:h-full">
                  <img 
                    src={filteredArticles[0].image}
                    alt={filteredArticles[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                      Article Vedette
                    </span>
                  </div>
                </div>

                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {categories.find(c => c.id === filteredArticles[0].category)?.name}
                    </span>
                    <span className="text-gray-500 text-sm">{filteredArticles[0].readTime} de lecture</span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {filteredArticles[0].title}
                  </h2>

                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {filteredArticles[0].excerpt}
                  </p>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-2 text-gray-600">
                      <User className="w-5 h-5" />
                      <span className="font-semibold">{filteredArticles[0].author}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-5 h-5" />
                      <span>{filteredArticles[0].date}</span>
                    </div>
                  </div>

                  <Link
                    to={`/blog/${filteredArticles[0].id}`}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 w-fit"
                  >
                    Lire l'Article
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.slice(1).map((article) => (
            <div key={article.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                    {categories.find(c => c.id === article.category)?.name}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{article.date}</span>
                  </div>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {article.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600 font-semibold">{article.author}</span>
                  </div>

                  <Link
                    to={`/blog/${article.id}`}
                    className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center gap-1"
                  >
                    Lire
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Aucun article trouvé pour cette recherche.</p>
          </div>
        )}

        {/* Newsletter Section */}
        <div className="mt-16 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Restez Informé</h3>
          <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">
            Recevez nos derniers articles, conseils et guides directement dans votre boîte mail
          </p>

          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:outline-none"
            />
            <button className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-bold hover:bg-emerald-50 transition-colors">
              S'abonner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;