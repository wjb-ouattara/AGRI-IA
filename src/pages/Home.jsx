import React from 'react'
import { Bs1CircleFill } from "react-icons/bs";
import { Bs2CircleFill } from "react-icons/bs";
import { Bs3CircleFill } from "react-icons/bs";
import { FaBrain,FaLeaf, FaRobot } from "react-icons/fa6";
import { LuTractor } from "react-icons/lu";
import { FaChartLine, FaQuestion, FaUser, FaUsers, FaUserTie } from "react-icons/fa";
import { Link } from 'react-router-dom';


const Home = () => {
  return (
  <section>
    <section className="text-center py-24 bg-gradient-to-b from-green-100 to-green-50">
      <h2 className="text-5xl font-extrabold text-green-800">
        Optimisez vos cultures
      </h2>
      <p className="mt-6 text-xl text-gray-700">
        Même sans analyse de sol
      </p>

      <div className="mt-10 flex justify-center gap-4">
        <button className="bg-green-600 text-white px-8 py-4 rounded-xl shadow hover: cursor-pointer hover:brightness-105">
          🌱 Commencer
        </button>
        <button className="border border-green-600 text-green-700 px-8 py-4 rounded-xl hover:cursor-pointer hover:bg-green-100">
          🍃 Découvrir
        </button>
      </div>
    </section>
    <section className="max-w-6xl mx-auto py-16 grid md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold">❌ Sans analyse de sol</h3>
        <p>Beaucoup d’agriculteurs n’ont pas accès aux laboratoires.</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold">✔ IA Agricole</h3>
        <p>Notre modèle estime les paramètres du sol intelligemment.</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold">📈 Meilleur rendement</h3>
        <p>Choisissez la culture la plus adaptée à votre terrain.</p>
      </div>
    </section>

    <section className="py-16 bg-white">
      <h2 className="text-3xl font-bold text-center mb-10">
        Comment ça marche ?
      </h2>

      <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-6 text-center">
        <div className='flex justify-center items-center gap-2 bg-green-100 rounded-xl shadow'><FaQuestion/><span>Questions</span></div>
        <div className='flex justify-center items-center gap-2 bg-green-100 rounded-xl shadow'><FaBrain/><span>IA</span></div>
        <div className='flex justify-center items-center gap-2 bg-green-100 rounded-xl shadow'><FaRobot/><span>Modèle ML</span></div>
        <div className='flex justify-center items-center gap-2 bg-green-100 rounded-xl shadow'><FaLeaf/> <span>Résultat</span></div>
      </div>
    </section>

    <section className="max-w-6xl mx-auto py-16">
      <h2 className="text-3xl font-bold text-center mb-10">
        Choisissez votre profil
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="text-xl font-bold flex items-center justify-center gap-1"><FaUser/><span>Niveau</span> <Bs1CircleFill /></h3>
          <p>Questions simples</p>
          <Link to='/level1' className="mt-4 inline-block bg-green-600 text-white px-4 py-2 rounded  filter hover:brightness-105">
            Commencer
          </Link>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="text-xl font-bold flex items-center justify-center gap-1"><FaUsers/><span>Niveau</span> <Bs2CircleFill /></h3>
          <p>Données agricoles</p>
          <Link to='/niveau_2' className="mt-4 inline-block bg-green-600 text-white px-4 py-2 rounded  filter hover:brightness-105">
            Commencer
          </Link>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="text-xl font-bold flex items-center justify-center gap-1"><FaUserTie/><span>Niveau</span> <Bs3CircleFill /></h3>
          <p>Données exactes</p>
          <Link to='/niveau_3' className="mt-4 inline-block bg-green-600 text-white px-4 py-2 rounded  hover:brightness-105">
            Commencer
          </Link>
        </div>
      </div>
    </section>
    <section className="py-20 text-center bg-green-700 text-white">
      <h2 className="text-4xl font-bold">
        Prêt à améliorer votre production ?
      </h2>
      <Link to='/analysis' className="mt-6 inline-block bg-white text-green-700 px-8 py-4 hover:text-white rounded-xl hover:brightness-95 font-semibold hover:bg-green-700  ">
        🌱 Lancer l’analyse
      </Link>
    </section>

  </section>
  )
}

export default Home