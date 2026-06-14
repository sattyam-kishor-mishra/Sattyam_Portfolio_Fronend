import React from 'react';
import { FiLinkedin as FiLinkedinIcon, FiMail as FiMailIcon } from 'react-icons/fi';

const Footer: React.FC = () => {
  const currentYear: number = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Satyam Kishor Mishra. All rights reserved.
            </p>
          </div>
          <div className="flex gap-4">
            <a href="https://www.linkedin.com/in/sattyam-kishor-mishra-a36b80161/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 transition-colors">
              {React.createElement(FiLinkedinIcon as any, { size: 20 })}
            </a>
            <a href="mailto:mishra.sattyamkishor@gmail.com" className="text-gray-400 hover:text-teal-400 transition-colors">
              {React.createElement(FiMailIcon as any, { size: 20 })}
            </a>
          </div>
        </div>
        <div className="text-center mt-4 text-xs text-gray-600">
          <p>Senior .NET Full Stack Developer | React | Next.js | Node.js | .NET Core | GraphQL</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;