import { useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import OfferTicker from "./components/OfferTicker";
import WhatsAppButton from "./components/WhatsAppButton";
import HomePage from "./pages/HomePage";
import PortfolioPage from "./pages/PortfolioPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import BlogPage from "./pages/BlogPage";

function App() {
  const [language, setLanguage] = useState('en');

  return (
    <div className="App min-h-screen bg-[#050505]">
      <BrowserRouter>
        <OfferTicker language={language} />
        <Header language={language} setLanguage={setLanguage} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage language={language} />} />
            <Route path="/services" element={<div className="min-h-screen pt-32 text-white text-center">Services Page - Coming Soon</div>} />
            <Route path="/portfolio" element={<PortfolioPage language={language} />} />
            <Route path="/about" element={<AboutPage language={language} />} />
            <Route path="/contact" element={<ContactPage language={language} />} />
            <Route path="/blog" element={<BlogPage language={language} />} />
          </Routes>
        </main>
        <Footer language={language} />
        <WhatsAppButton language={language} />
      </BrowserRouter>
    </div>
  );
}

export default App;
