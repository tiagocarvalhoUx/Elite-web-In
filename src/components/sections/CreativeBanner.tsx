import React from 'react';

const CreativeBanner = () => {
  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-3 sm:py-4 mt-14 sm:mt-16 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-white rounded-full animate-float" style={{ animationDelay: '-1s' }}></div>
        <div className="absolute bottom-1/2 right-1/4 w-2 h-2 bg-white rounded-full animate-float" style={{ animationDelay: '-2s' }}></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-center justify-center text-center">
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Animated icon */}
            <div className="animate-pulse">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            {/* Banner text */}
            <p className="text-white text-sm sm:text-base font-medium">
              <span className="hidden sm:inline">🚀 We turn your ideas into digital reality!</span>
              <span className="sm:hidden">🚀 Your ideas, our expertise!</span>
            </p>
            {/* CTA Button */}
            <button
              onClick={scrollToContact}
              className="bg-white text-purple-600 px-3 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <span className="hidden sm:inline">Start Now</span>
              <span className="sm:hidden">Start</span>
            </button>
          </div>
        </div>
        {/* Sliding offer text */}
        <div className="mt-2 overflow-hidden">
          <div className="animate-pulse">
            <p className="text-white text-xs sm:text-sm text-center opacity-90">
              <span className="hidden sm:inline">💡 Free consultation • No-obligation quote • 24/7 support</span>
              <span className="sm:hidden">💡 Free consultation • Free quote</span>
            </p>
          </div>
        </div>
      </div>
      {/* Decorative wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 40" className="w-full h-4 text-gray-50">
            <path fill="currentColor" d="M0,0 C150,40 350,40 600,20 C850,0 1050,0 1200,20 L1200,40 L0,40 Z" />
          </svg>
        </div>
      </section>
  );
};

export default CreativeBanner;
