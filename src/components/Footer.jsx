import { Leaf, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-600 p-2 rounded-xl">
                <Leaf className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold">SmartAgri</span>
            </div>
            <p className="text-gray-300 mb-4">
              Révolutionnez votre agriculture avec l'intelligence artificielle. 
              Maximisez vos rendements sans analyse de sol coûteuse.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors">
                📘
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors">
                🐦
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors">
                📷
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-emerald-400 transition-colors">Accueil</Link></li>
              <li><Link to="/predict" className="text-gray-300 hover:text-emerald-400 transition-colors">Prédiction</Link></li>
              <li><Link to="/technique" className="text-gray-300 hover:text-emerald-400 transition-colors">Conseils</Link></li>
              <li><Link to="/premium" className="text-gray-300 hover:text-emerald-400 transition-colors">Premium</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-300">
                <Mail className="w-4 h-4 text-emerald-400" />
                contact@smartagri.com
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Phone className="w-4 h-4 text-emerald-400" />
                +212 6XX XXX XXX
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <MapPin className="w-4 h-4 text-emerald-400" />
                Casablanca, Maroc
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>© 2025 SmartAgri - Tous droits réservés | Projet IA pour l'Agriculture</p>
        </div>
      </div>
    </footer>
  );
}