import { Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";

import Home from "./pages/Home/Home.jsx";
import About from "./pages/About/About.jsx";
import Products from "./pages/Products/Products.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import AirFresheners from "./pages/Air-Fresheners/Air-Fresheners.jsx";
import Perfumes from "./pages/Perfumes/Perfumes.jsx";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products/air-fresheners" element={<AirFresheners />} />
        <Route path="/products/perfumes" element={<Perfumes />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
