import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "../src/pages/Home.jsx"
import Analysis from "../src/pages/Analysis.jsx";
import Predict from "../src/pages/Predict.jsx";
import About from "../src/pages/About.jsx";
import Technique from "../src/pages/Technique.jsx";
import Niveau_1 from "../src/pages/Level1.jsx";
import Niveau_2 from "../src/pages/Niveau_2.jsx";
import Niveau_3 from "../src/pages/Niveau_3.jsx"; 
import Premium from "../src/pages/Premium.jsx";
import Fonctionnement from "./pages/Fonctionnement.jsx";
import Level1 from "../src/pages/Level1.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Layout global */}
        <Route element={<MainLayout />}>

          <Route path="/" element={<Home />} />
          <Route path="/predict" element={<Predict />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/about" element={<About />} />
          <Route path="/fonctionnement" element={<Fonctionnement />} />
          <Route path="/technique" element={<Technique />} />
          <Route path="/level1" element={<Level1 />} />
          <Route path="/niveau_2" element={<Niveau_2 />} />
          <Route path="/niveau_3" element={<Niveau_3 />} />
          <Route path="/premium" element={<Premium />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
