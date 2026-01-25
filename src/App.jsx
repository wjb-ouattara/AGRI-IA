import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Level1 from "./pages/Level1";
import Level2 from "./pages/Level2";
import Level3 from "./pages/Level3";
import Predict from "./pages/Predict";
import CropDetails from "./pages/cropDetails";
import Fonctionnement from "./pages/Fonctionnement";
import Technique from "./pages/Technique";
import About from "./pages/About";
import Premium from "./pages/Premium";
import Dashboard from "./pages/Dashboard";
import Blog from "./pages/Blog";
import BlogArticle from "./pages/BlogArticle";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="level1" element={<Level1 />} />
          <Route path="level2" element={<Level2 />} />
          <Route path="level3" element={<Level3 />} />
          <Route path="predict" element={<Predict />} />
          <Route path="crop-details/:cropName" element={<CropDetails />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="fonctionnement" element={<Fonctionnement />} />
          <Route path="technique" element={<Technique />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:articleId" element={<BlogArticle />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="premium" element={<Premium />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;