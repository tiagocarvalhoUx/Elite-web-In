
import React from "react";

const StatsSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 gradient-bg text-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          <div className="animate-float">
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">150+</div>
            <div className="text-sm sm:text-lg md:text-xl opacity-90">Projects Completed</div>
          </div>
          <div className="animate-float" style={{ animationDelay: "-1s" }}>
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">98%</div>
            <div className="text-sm sm:text-lg md:text-xl opacity-90">Client Satisfaction</div>
          </div>
          <div className="animate-float" style={{ animationDelay: "-2s" }}>
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">5+</div>
            <div className="text-sm sm:text-lg md:text-xl opacity-90">Years Experience</div>
          </div>
          <div className="animate-float" style={{ animationDelay: "-3s" }}>
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">24/7</div>
            <div className="text-sm sm:text-lg md:text-xl opacity-90">Technical Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;