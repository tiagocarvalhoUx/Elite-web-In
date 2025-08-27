import React, { useState, useEffect } from 'react';

const NavBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const scrollToSection = (event) => {
    event.preventDefault();
  const href = event.currentTarget.getAttribute('href');
  const section = document.querySelector(href);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`fixed w-full z-40 glass-effect transition-all duration-300${scrolled ? ' bg-white/95' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg sm:text-xl">WD</span>
            </div>
            <span className="text-xl text-gray-500 border-b-2 border-transparent font-bold">Elite Web Designer</span>
          </div>
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" onClick={scrollToSection} className="text-gray-700 hover:text-blue-600 transition-colors font-semibold">Home</a>
            <a href="#services" onClick={scrollToSection} className="text-gray-700 hover:text-blue-600 transition-colors font-semibold">Services</a>
            <a href="#projects" onClick={scrollToSection} className="text-gray-700 hover:text-blue-600 transition-colors font-semibold">Projects</a>
            <a href="#contact" onClick={scrollToSection} className="text-gray-700 hover:text-blue-600 transition-colors font-semibold">Contact</a>
          </div>
          {/* Mobile Menu Button */}
          <button onClick={toggleMobileMenu} className="md:hidden p-2" aria-label="Menu">
            <svg className="w-7 h-7 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {!mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              ) : (
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                )}
              </svg>
            </button>
          </div>
          {/* Mobile Menu Melhorado */}

          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 bg-black/10 backdrop-blur-sm flex flex-col items-center justify-start pt-24 space-y-6 px-6 fade-enter-active fade-leave-active">
              <button onClick={toggleMobileMenu} className="absolute top-6 right-6 text-white bg-black/30 rounded-full p-2 shadow-lg focus:outline-none" aria-label="Fechar menu">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <a href="#home" onClick={scrollToSection} className="block text-2xl font-bold text-purple-300 hover:text-blue-300 transition-colors py-2 w-full text-center border border-blue-500 rounded-full bg-gray-400/20">Home</a>
              <a href="#services" onClick={scrollToSection} className="block text-2xl font-bold text-purple-300 hover:text-blue-300 transition-colors py-2 w-full text-center border border-blue-500 rounded-full bg-gray-400/20">Services</a>
              <a href="#projects" onClick={scrollToSection} className="block text-2xl font-bold text-purple-300 hover:text-blue-300 transition-colors py-2 w-full text-center border border-blue-500 rounded-full bg-gray-400/20">Projects</a>
              <a href="#contact" onClick={scrollToSection} className="block text-2xl font-bold text-purple-300 hover:text-blue-300 transition-colors py-2 w-full text-center border border-blue-500 rounded-full bg-gray-400/20">Contact</a>
            </div>
          )}

        </div>
      </nav>
  );
};

export default NavBar;
