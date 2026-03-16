import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import HeroSlider from "./components/HeroSlider";
import Services from "./components/Services";
import Consulting from "./components/Consulting";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import WebDevelopment from "./pages/WebDevelopment";
import MobileApp from "./pages/MobileApp";
import SEO from "./pages/SEO";

function Home() {
  return (
    <>
      <HeroSlider />
      <Services />
      <Consulting />
      <Portfolio />
      <Contact />
    </>
  );
}

function App() {
  return (
    <div>
      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/services/web-development" element={<WebDevelopment />} />
        <Route path="/services/mobile-app" element={<MobileApp />} />
        <Route path="/services/seo" element={<SEO />} />

      </Routes>

      <Footer />
    </div>
  );
}

export default App;