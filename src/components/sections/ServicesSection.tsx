import React from 'react';

const ServicesSection = () => {
  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-4">Our Services</h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            We offer complete web development solutions focused on performance and user experience
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="group bg-gradient-to-br from-blue-50 to-indigo-100 p-6 sm:p-8 rounded-2xl hover-scale hover:shadow-2xl transition-all duration-500">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-800">Frontend Development</h3>
            <p className="text-gray-600 leading-relaxed">
              We create modern and responsive interfaces using the latest technologies like React, Vue.js, and TypeScript.
            </p>
          </div>
          <div className="group bg-gradient-to-br from-purple-50 to-pink-100 p-6 sm:p-8 rounded-2xl hover-scale hover:shadow-2xl transition-all duration-500">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-800">Backend Development</h3>
            <p className="text-gray-600 leading-relaxed">
              Robust and scalable systems with Node.js, Express.js, and databases optimized for high performance.
            </p>
          </div>
          <div className="group bg-gradient-to-br from-green-50 to-emerald-100 p-6 sm:p-8 rounded-2xl hover-scale hover:shadow-2xl transition-all duration-500">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-800">UI/UX Design</h3>
            <p className="text-gray-600 leading-relaxed">
              Intuitive, user-centered designs that turn visitors into customers through exceptional experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
