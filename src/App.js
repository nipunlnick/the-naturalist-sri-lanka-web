// src/App.js

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from './components/Header'
import Relax from './pages/Relax';
import Camping from './pages/Camping';
import Safari from './pages/Safari';
import Tours from './pages/Tours';
import Foodstuff from './pages/Foodstuff';
import WhyNaturalist from './pages/WhyNaturalist';
import Gallery from './pages/Gallery';
import Rates from './pages/Rates';
import Blog from "./pages/Blog";
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import Footer from './components/Footer';

export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/relax" element={<Relax />} />
        <Route path="/camping" element={<Camping />} />
        <Route path="/safari" element={<Safari />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/foodstuff" element={<Foodstuff />} />
        <Route path="/why" element={<WhyNaturalist />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/rates" element={<Rates />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
      <Footer />
    </Router>
  );
}

