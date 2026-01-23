import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "../src/pages/Home.jsx"
import Analysis from "../src/pages/Analysis.jsx";
import Predict from "../src/pages/Predict.jsx";
import About from "../src/pages/About.jsx";
import Technique from "../src/pages/Technique.jsx";
import Level1 from "../src/pages/Level1.jsx";
import Level2 from "../src/pages/Level2.jsx";
import Level3 from "../src/pages/Level3.jsx"; 
import Premium from "../src/pages/Premium.jsx";
import Fonctionnement from "./pages/Fonctionnement.jsx";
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
          <Route path="/level2" element={<Level2 />} />
          <Route path="/level3" element={<Level3 />} />
          <Route path="/premium" element={<Premium />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
