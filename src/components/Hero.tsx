import React from 'react';
import { FiLinkedin as FiLinkedinIcon, FiMail as FiMailIcon, FiPhone as FiPhoneIcon, FiMapPin as FiMapPinIcon, FiCalendar as FiCalendarIcon } from 'react-icons/fi';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full text-sm font-semibold">
                Senior .NET Full Stack Developer
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Satyam Kishor Mishra
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6">
              9.5+ Years of Excellence in Full Stack Development
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                {React.createElement(FiMailIcon as any, { className: "text-teal-600" })}
                <span>mishra.sattyamkishor@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                {React.createElement(FiPhoneIcon as any, { className: "text-teal-600" })}
                <span>+91 8299818366</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                {React.createElement(FiMapPinIcon as any, { className: "text-teal-600" })}
                <span>Ghaziabad, India</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                {React.createElement(FiCalendarIcon as any, { className: "text-teal-600" })}
                <span>31 Dec 1984</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get In Touch
              </a>
              <a
                href="https://www.linkedin.com/in/sattyam-kishor-mishra-a36b80161/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 flex items-center gap-2"
              >
                {React.createElement(FiLinkedinIcon as any, { size: 20 })}
                LinkedIn
              </a>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 p-1">
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl md:text-7xl font-bold text-teal-600 dark:text-teal-400">SK</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">Satyam Mishra</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-teal-600 rounded-full p-3 shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;