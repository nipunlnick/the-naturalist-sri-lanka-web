// src/App.js

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import About from './pages/About';
import AgroTourism from './pages/AgroTourism';
import BirdChecklist from './pages/BirdChecklist';
import BirdWatching from './pages/BirdWatching';
import Blog from "./pages/Blog";
import Camping from './pages/Camping';
import ContactUs from './pages/ContactUs';
import ClassicYalaSafari from './pages/ClassicYalaSafari';
import CultureHistoryHospitality from './pages/CultureHistoryHospitality'
import EcoTent from './pages/EcoTent';
import Foodstuff from './pages/Foodstuff';
import Footer from './components/Footer';
import Gallery from './pages/Gallery';
import Header from './components/Header'
import HistoricalTravelers from './pages/HistoricalTravelers'
import Home from './pages/Home';
import LocalCulture from './pages/LocalCulture';
import NaturalistTours from './pages/NaturalistTours'
import NightSafari from './pages/NightSafari';
import PhotoTours from './pages/PhotoTours';
import Rates from './pages/Rates';
import Relax from './pages/Relax';
import Safari from './pages/Safari';
import Tours from './pages/Tours';
import VillageLifeAgriculture from './pages/VillageLifeAgriculture';
import Vision from './pages/Vision'
import WhyNaturalist from './pages/WhyNaturalist';
import WildSLTour from './pages/WildSLTour';

import DuskyArchOfHeaven from "./pages/DuskyArchOfHeaven";
import KingdomAmongTheHills from "./pages/KingdomAmongTheHills";
import LordHorton from "./pages/LordHorton";
import TheLeopardAtTopawewa from "./pages/TheLeopardAtTopawewa";
import ThePearlOfTheIndianOcean from "./pages/ThePearlOfTheIndianOcean";
import TheSacredSummit from "./pages/TheSacredSummit";


export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        <Route path="/about" element={<About />} />
        <Route path="/agro-tourism" element={<AgroTourism />} />
        <Route path="/bird-watching" element={<BirdWatching />} />
        <Route path="/birds-checklist" element={<BirdChecklist />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/camping" element={<Camping />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/Classic-yala-safari" element={<ClassicYalaSafari />} />
        <Route path="/culture-history-hospitality" element={<CultureHistoryHospitality />} />
        <Route path="/luxury-eco-tent" element={<EcoTent />} />
        <Route path="/foodstuff" element={<Foodstuff />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/historical-travelers" element={<HistoricalTravelers />} />
        <Route path="/" element={<Home />} />
        <Route path="/local-culture-tours" element={<LocalCulture />} />
        <Route path="/naturalist-tours" element={<NaturalistTours />} />
        <Route path="/night-safari" element={<NightSafari />} />
        <Route path="/photo-tours" element={<PhotoTours />} />
        <Route path="/rates" element={<Rates />} />
        <Route path="/relax" element={<Relax />} />
        <Route path="/safari" element={<Safari />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/village-life-agriculture" element={<VillageLifeAgriculture />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/why-naturalist" element={<WhyNaturalist />} />
        <Route path="/wild-sri-lanka-tour" element={<WildSLTour />} />

        <Route path="/blog/dusky-arch-of-heaven" element={<DuskyArchOfHeaven />} />
        <Route path="/blog/kingdom-among-the-hills" element={<KingdomAmongTheHills />} />
        <Route path="/blog/lord-horton" element={<LordHorton />} />
        <Route path="/blog/the-leopard-at-topawewa" element={<TheLeopardAtTopawewa />} />
        <Route path="/blog/the-pearl-of-the-indian-ocean" element={<ThePearlOfTheIndianOcean />} />
        <Route path="/blog/the-sacred-summit" element={<TheSacredSummit />} />
      </Routes>
      <Footer />
    </Router>
  );
}

