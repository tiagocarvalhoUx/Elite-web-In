import React from 'react';
import NavBar from "./components/sections/NavBar";
import CreativeBanner from "./components/sections/CreativeBanner";
import HeroSection from "./components/sections/HeroSection";
// import ComponentsShowcase from './components/ComponentsShowcase'; // Descomente se existir
import ServicesSection from "./components/sections/ServicesSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import StatsSection from "./components/sections/StatsSection";
import ContactSection from "./components/sections/ContactSection";
import FooterSection from "./components/sections/FooterSection";
import FloatingWhatsApp from "./components/sections/FloatingWhatsApp";

function App() {
  return (
    <div className="bg-gray-50 overflow-x-hidden">
      <NavBar />
      <CreativeBanner />
      <HeroSection />
     
      <ServicesSection />
      <ProjectsSection />
      <StatsSection />
      <ContactSection />
      <FooterSection />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
