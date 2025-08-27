
import React, { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  message: ""
};

const ContactSection: React.FC = () => {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Hello! I would like to request a quote:\n\n*Name:* ${form.name}\n*Email:* ${form.email}\n*Phone:* ${form.phone}\n*Project Type:* ${form.projectType}\n*Description:* ${form.message}`;
    const whatsappUrl = `https://wa.me/5518981142927?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank");
    setForm(initialForm);
    alert("Redirecting to WhatsApp...");
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gradient mb-4 font-segoe-ui-emoji">Let's Talk</h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-2xl mx-auto font-segoe-ui-emoji">
            Ready to turn your idea into reality? Contact us for a personalized quote.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6 sm:space-y-8">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-2 font-segoe-ui-emoji">Location</h3>
                <p className="text-gray-600 text-base sm:text-lg font-segoe-ui-emoji">Araçatuba, SP - Brazil<br />Service throughout Brazil</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-2 font-segoe-ui-emoji">Phone & WhatsApp</h3>
                <p className="text-gray-600 text-base sm:text-lg font-segoe-ui-emoji">(18) 98114-2927<br />Available 24h via WhatsApp</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-2 font-segoe-ui-emoji">E-mail</h3>
                <p className="text-gray-600 text-base sm:text-lg font-segoe-ui-emoji">eliteprimestoreselite@gmail.com<br />Reply within 2 hours</p>
              </div>
            </div>
          </div>
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-50 to-white p-6 sm:p-8 rounded-2xl shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-base sm:text-lg font-segoe-ui-emoji"
                    required
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-base sm:text-lg font-segoe-ui-emoji"
                    required
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone/WhatsApp"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-base sm:text-lg font-segoe-ui-emoji"
                  required
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
              <div>
                <select
                  name="projectType"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-base sm:text-lg font-segoe-ui-emoji"
                  required
                  value={form.projectType}
                  onChange={handleChange}
                >
                  <option value="">Select project type</option>
                  <option value="site-institucional">Institutional Website</option>
                  <option value="e-commerce">E-commerce</option>
                  <option value="aplicativo-mobile">Mobile App</option>
                  <option value="sistema-web">Web System</option>
                  <option value="landing-page">Landing Page</option>
                  <option value="outro">Other</option>
                </select>
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Describe your project..."
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-base sm:text-lg font-segoe-ui-emoji"
                  required
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 sm:py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all hover-scale shadow-lg text-base sm:text-lg font-segoe-ui-emoji"
              >
                Request Free Quote
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;