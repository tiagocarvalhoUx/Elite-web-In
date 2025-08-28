import React from 'react';
import Banner from '../../assets/images/home-hero-banner.png'

const HeroSection = () => {
  const scrollToProjects = () => {
    const projectsSection = document.querySelector('#projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };
  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  // Imagem importada via caminho relativo direto no src
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background com banner de laptop colorido */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black">
        {/* Banner principal */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src={Banner}
            alt="Creative laptop banner"
            className="w-full h-full object-cover opacity-90"
          />
        </div>
      </div>
      {/* Partículas animadas */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-white rounded-full opacity-30 animate-float"></div>
        <div className="absolute top-1/3 right-1/3 w-6 h-6 bg-blue-400 rounded-full opacity-20 animate-float" style={{ animationDelay: '-2s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-yellow-400 rounded-full opacity-40 animate-float" style={{ animationDelay: '-4s' }}></div>
        <div className="absolute top-1/2 right-1/4 w-5 h-5 bg-red-400 rounded-full opacity-25 animate-float" style={{ animationDelay: '-1s' }}></div>
        <div className="absolute top-2/3 left-1/5 w-2 h-2 bg-purple-400 rounded-full opacity-35 animate-float" style={{ animationDelay: '-3s' }}></div>
        <div className="absolute bottom-1/3 right-1/5 w-4 h-4 bg-orange-400 rounded-full opacity-30 animate-float" style={{ animationDelay: '-1.5s' }}></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 text-center text-white relative z-20">
        <div className="mb-6 sm:mb-8 animate-float">
          <div className="mx-auto w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center neon-glow shadow-2xl">
            <span className="text-white font-bold text-3xl sm:text-5xl">WD</span>
          </div>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 animate-pulse-slow text-shadow-lg">
          Elite Web Designer
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 opacity-90 max-w-3xl mx-auto px-4 text-shadow">
          Turning ideas into extraordinary digital experiences with innovative design and cutting-edge technology
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
          <button
            onClick={scrollToProjects}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover-scale hover:from-blue-600 hover:to-purple-700 transition-all shadow-2xl border-2 border-transparent hover:border-white/30"
          >
            View Projects
          </button>
          <button
            onClick={scrollToContact}
            className="border-2 border-white/80 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-white hover:text-gray-800 transition-all hover-scale backdrop-blur-sm"
          >
            Contact Us
          </button>
          </div>
        </div>
        {/* Scroll indicator */}
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
          <svg class="w-6 h-6 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>
  );
};

export default HeroSection;
