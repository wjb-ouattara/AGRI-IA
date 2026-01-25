import { Link } from "react-router-dom";
import { Leaf, Home, TrendingUp, Settings, BookOpen, Info, Crown, LayoutDashboard, MessageCircle, HelpCircle } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 text-white shadow-2xl fixed w-full top-0 left-0 z-50 border-b border-emerald-500/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:scale-105 transition-transform duration-300">
            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-bold tracking-tight">SmartAgri</span>
          </Link>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-1">
            <Link 
              to="/" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
            >
              <Home className="w-4 h-4" />
              Accueil
            </Link>
            <Link 
              to="/dashboard" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 font-medium">
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>
            <Link 
              to="/predict" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 font-medium">
              <TrendingUp className="w-4 h-4" />
              Prédiction
            </Link>
            <Link 
              to="/fonctionnement" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
            >
              <Settings className="w-4 h-4" />
              Settings
            </Link>
            <Link 
              to="/technique" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
            >
              <BookOpen className="w-4 h-4" />
              Conseils
            </Link>

            <Link 
              to="/blog" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 font-medium">
              Blog
            </Link>
            <Link 
              to="/faq" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
            >
              <HelpCircle className="w-4 h-4" />
              FAQ
            </Link>
             <Link 
              to="/contact" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              Contact
            </Link>
            <Link 
              to="/about" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
            >
              <Info className="w-4 h-4" />
              About
            </Link>
            <Link 
              to="/premium" 
              className="flex items-center gap-2 px-4 py-2 ml-2 bg-amber-500 rounded-lg hover:bg-amber-600 transition-all duration-300 font-bold shadow-lg hover:scale-105"
            >
              <Crown className="w-4 h-4" />
              Premium
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}