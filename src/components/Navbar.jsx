import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white p-4 z-300 fixed w-full top-0 left-0 shadow-[0_4px_10px_rgba(0,0,0,0.5)] border-b border-[rgba(255,255,255,0.2)]">
      <div className="flex justify-between titre items-center"> 
        <Link to="/" className="font-bold"><span className="text-4xl pl-1">🌱</span> <span className="text-3xl">SmartAgri</span></Link>
        <Link to="/">Accueil</Link>
        <Link to="/predict">Prédiction</Link>
        <Link to="/fonctionnement">Fonctionnement</Link>
        <Link to="/technique">Conseils Agricoles</Link>
        <Link to="/about"><span className="pr-1">À propos</span></Link>
        <Link to="/premium">Offre Premium</Link>
      </div>
    </nav>
  );
}
