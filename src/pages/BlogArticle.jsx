import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, User, Clock, Share2, BookmarkPlus, Facebook, Twitter, Linkedin } from "lucide-react";

const BlogArticle = () => {
  const { articleId } = useParams();

  // Simuler un article (à remplacer par une API)
  const article = {
    id: articleId,
    title: "10 Techniques pour Améliorer la Fertilité de Votre Sol",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200",
    author: "Dr. Ahmed Bennani",
    authorImage: "https://ui-avatars.com/api/?name=Ahmed+Bennani&background=10b981&color=fff",
    date: "20 Janvier 2025",
    readTime: "8 min",
    category: "Techniques",
    content: `
      <h2>Introduction</h2>
      <p>La fertilité du sol est la clé d'une agriculture productive et durable. Dans cet article, nous allons explorer 10 techniques éprouvées pour améliorer naturellement la qualité de votre sol.</p>

      <h2>1. Rotation des Cultures</h2>
      <p>La rotation des cultures est l'une des pratiques les plus anciennes et les plus efficaces pour maintenir la fertilité du sol. En alternant différentes familles de plantes, vous évitez l'épuisement des nutriments spécifiques et réduisez les maladies.</p>
      <ul>
        <li>Année 1: Légumineuses (fixent l'azote)</li>
        <li>Année 2: Céréales (consomment l'azote fixé)</li>
        <li>Année 3: Cultures à racines profondes</li>
        <li>Année 4: Cultures vertes (engrais vert)</li>
      </ul>

      <h2>2. Compostage</h2>
      <p>Le compost est l'or noir du jardinier. Il enrichit le sol en matière organique, améliore sa structure et nourrit les micro-organismes bénéfiques.</p>
      <p><strong>Recette de compost rapide:</strong></p>
      <ul>
        <li>50% de matières vertes (épluchures, tontes de gazon)</li>
        <li>50% de matières brunes (feuilles mortes, paille)</li>
        <li>Retourner toutes les 2 semaines</li>
        <li>Maintenir humide mais pas détrempé</li>
      </ul>

      <h2>3. Engrais Verts</h2>
      <p>Les engrais verts sont des plantes cultivées spécifiquement pour être enfouies dans le sol. Ils apportent de la matière organique et des nutriments.</p>
      <p><strong>Meilleures options:</strong> Trèfle, moutarde, phacélie, vesce</p>

      <h2>4. Paillage</h2>
      <p>Le paillage protège le sol, conserve l'humidité et se décompose progressivement en apportant des nutriments.</p>

      <h2>5. Amendements Calcaires</h2>
      <p>Si votre sol est trop acide (pH < 6), un amendement calcaire peut rééquilibrer le pH et améliorer la disponibilité des nutriments.</p>

      <h2>6. Mycorhizes</h2>
      <p>Ces champignons symbiotiques augmentent l'absorption des nutriments par les racines de 30 à 40%.</p>

      <h2>7. Lombricompost</h2>
      <p>Le vermicompost est encore plus riche que le compost classique. Les vers de terre produisent un amendement exceptionnel.</p>

      <h2>8. Repos du Sol</h2>
      <p>Laisser une parcelle en jachère permet au sol de se régénérer naturellement.</p>

      <h2>9. Travail Minimal du Sol</h2>
      <p>Éviter le labour profond préserve la structure du sol et la vie microbienne.</p>

      <h2>10. Associations de Plantes</h2>
      <p>Certaines plantes s'entraident en enrichissant le sol ou en protégeant contre les parasites.</p>

      <h2>Conclusion</h2>
      <p>L'amélioration de la fertilité du sol est un processus à long terme qui demande de la patience. En combinant plusieurs de ces techniques, vous créerez un sol vivant, riche et productif pour des années à venir.</p>
    `,
    tags: ["Fertilité", "Sol", "Techniques", "Bio"],
    relatedArticles: [
      { id: 2, title: "Calendrier de Plantation Printemps 2025" },
      { id: 5, title: "Rotation des Cultures : Le Guide Complet" }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-emerald-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link 
          to="/blog  "className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold mb-8 transition-colors">
          <ArrowLeft className="w-5 h-5" />
           Retour au Blog
        </Link>
        {/* Article Header */}
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-8">
      <div className="relative h-64 md:h-96">
        <img 
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      <div className="p-8 md:p-12">
        <div className="flex items-center gap-4 mb-6">
          <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold">
            {article.category}
          </span>
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{article.readTime} de lecture</span>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          {article.title}
        </h1>

        <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <img 
              src={article.authorImage}
              alt={article.author}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <p className="font-bold text-gray-900">{article.author}</p>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <Calendar className="w-4 h-4" />
                <span>{article.date}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <BookmarkPlus className="w-5 h-5" />
            </button>
            <button className="p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Article Content */}
        <div 
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
          style={{
            lineHeight: '1.8',
            fontSize: '1.125rem'
          }}
        />

        {/* Tags */}
        <div className="flex items-center gap-3 mt-12 pt-8 border-t border-gray-200">
          <span className="font-semibold text-gray-900">Tags:</span>
          {article.tags.map((tag, idx) => (
            <span 
              key={idx}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm hover:bg-gray-200 cursor-pointer transition-colors"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Share Buttons */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="font-semibold text-gray-900 mb-4">Partager cet article:</p>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              <Facebook className="w-5 h-5" />
              Facebook
            </button>
            <button className="flex items-center gap-2 bg-sky-500 text-white px-6 py-3 rounded-lg hover:bg-sky-600 transition-colors">
              <Twitter className="w-5 h-5" />
              Twitter
            </button>
            <button className="flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors">
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </button>
          </div>
        </div>
      </div>
    </div>

    {/* Related Articles */}
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Articles Similaires</h3>
      <div className="space-y-4">
        {article.relatedArticles.map((related) => (
          <Link
            key={related.id}
            to={`/blog/${related.id}`}
            className="block p-4 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <p className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                {related.title}
              </p>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 transition-colors" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
</div>
);
};
export default BlogArticle;