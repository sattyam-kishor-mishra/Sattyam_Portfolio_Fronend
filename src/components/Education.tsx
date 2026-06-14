import React from 'react';
import { IconType } from 'react-icons';
import { FiBookOpen, FiCode } from 'react-icons/fi';

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  icon: IconType;
}

const education: EducationItem[] = [
  {
    degree: "Master of Technology in Information Security",
    institution: "National Institute of Technology",
    period: "2010 - 2012",
    icon: FiBookOpen
  },
  {
    degree: "Bachelor of Engineering in Computer Science And Engineering",
    institution: "Nagpur University",
    period: "2004 - 2008",
    icon: FiCode
  }
];

const hobbies: string[] = [
  "Leading coding workshops and knowledge-sharing sessions",
  "Engaging in technology think-tanks and innovation forums",
  "Exploring advanced level of Cloud solutions"
];

const Education: React.FC = () => {
  return (
    <section id="education" className="bg-white dark:bg-gray-800">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">Education & Interests</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {education.map((edu, idx) => (
            <div key={idx} className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-3">
                {React.createElement(edu.icon as any, { className: "text-teal-600 text-2xl" })}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{edu.degree}</h3>
              </div>
              <p className="text-teal-600 dark:text-teal-400 font-medium">{edu.institution}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{edu.period}</p>
            </div>
          ))}
        </div>
        <div className="bg-gradient-to-r from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-6">Beyond Coding</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {hobbies.map((hobby, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                <p className="text-gray-700 dark:text-gray-300">{hobby}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;