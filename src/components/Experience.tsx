import React from 'react';
import { FiBriefcase as FiBriefcaseIcon, FiAward as FiAwardIcon } from 'react-icons/fi';

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
  achievement?: string;
}

const experiences: ExperienceItem[] = [
  {
    company: "Coforge Limited",
    role: "Technical Analyst",
    period: "Dec 2021 - Present",
    responsibilities: [
      "Technical leadership and mentorship, quality assurance, innovation in system design",
      "Developed, documented and revised system design procedures and quality standards",
      "Crafted comprehensive Proof of Concepts (POCs) to validate ideas and optimize processes",
      "Enhanced monolithic WebAPI to streamline Hotel Search and Booking processes",
      "Developed Frontend in ReactJs (Typescript), NextJs and Backend in NodeJs and Apollo-GraphQL for Hotel & Flights Search to Booking functionality",
      "Collaborated in developing a B2C web application for Hotels/Flights Search and Booking"
    ],
    achievement: "Launched B2C web application improving Hotels/Flights search and booking processes, resulting in a 20% increase in client retention"
  },
  {
    company: "Mindtree Limited",
    role: "Module Lead",
    period: "May 2021 - Oct 2021",
    responsibilities: [
      "Developed and implemented module-level strategies for improving team productivity",
      "Provided technical guidance and support to junior staff members",
      "Deployed updates, patches, bug fixes and new features to production servers",
      "Contributed to the development of a client product using .NET Core Web-API, Restful services, ReactJs, Entity Core Framework, AWS Lambda, and DynamoDB",
      "Managed internal entities to ensure seamless functionality and performance"
    ]
  },
  {
    company: "HotelHub LLP.",
    role: "Software Engineer",
    period: "Jan 2020 - May 2021",
    responsibilities: [
      "Integrated third party services with existing backend systems",
      "Proposed ideas for enhancing existing applications",
      "Assisted junior developers with coding concepts and debugging",
      "Collaborated with cross-functional team to define features and build products",
      "Contributed to the development of B2B products: 'Upsell for GDS Terminals' and 'Single-click Booking'",
      "Leveraged technologies such as .NET Web-API, JQuery, ADO.NET, Redis cache, and MVC Architecture"
    ]
  },
  {
    company: "Cognizant",
    role: "Project Associate",
    period: "Jul 2019 - Jan 2020",
    responsibilities: [
      "Implemented software development best practices",
      "Collaborated for technical support on application issues",
      "Integrated third-party APIs into existing software solutions",
      "Served as Developer and Tech Lead for 'Drug Tool configuration'",
      "Orchestrated the integration of technologies like .NET Web-API, Angular 8, and Entity Framework"
    ],
    achievement: "Key developer in negotiable system for hotel contracts, reducing manual processing time by 50%, enhancing operational efficiency"
  },
  {
    company: "Ti Infotech Pvt Ltd",
    role: "Software Consultant",
    period: "May 2018 - Jul 2019",
    responsibilities: [
      "Developed custom software applications",
      "Identified areas for improvement in software products",
      "Worked with team members to accomplish goals and address product issues",
      "Led the development of a B2B2C system for Booking Hotels, Flights, and Packages",
      "Integrated Angular 2.0 to improve interactivity and responsiveness"
    ]
  },
  {
    company: "Genx Solutions Pvt Ltd",
    role: "Software Developer",
    period: "May 2015 - Mar 2018",
    responsibilities: [
      "Integrated third party services with backend systems",
      "Designed database structures for data storage",
      "Debugged code to identify and fix errors",
      "Worked with stakeholders to understand requirements",
      "Collaborated with team members for project completion",
      "Played a role in developing the 'Negotiable System', 'BackOffice module', and 'Search and Booking Engine' for Hotel, Flight, and Packages"
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="bg-gray-50 dark:bg-gray-900">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">Work Experience</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
          <p className="section-subtitle">9.5+ years of progressive experience in full stack development</p>
        </div>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-1 bg-teal-200 dark:bg-teal-900 h-full"></div>
          
          {experiences.map((exp, index) => (
            <div key={index} className={`relative flex flex-col md:flex-row mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="md:w-1/2"></div>
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-teal-600 rounded-full border-4 border-white dark:border-gray-900 mt-1"></div>
              <div className="md:w-1/2 pl-8 md:pl-12">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover">
                  <div className="flex items-center gap-2 mb-2">
                    {React.createElement(FiBriefcaseIcon as any, { className: "text-teal-600" })}
                    <span className="text-sm text-teal-600 dark:text-teal-400 font-semibold">{exp.period}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                  <p className="text-teal-600 dark:text-teal-400 font-semibold mb-3">{exp.company}</p>
                  <ul className="space-y-2 mb-4">
                    {exp.responsibilities.slice(0, 3).map((resp, i) => (
                      <li key={i} className="text-gray-600 dark:text-gray-400 text-sm flex items-start gap-2">
                        <span className="text-teal-600 mt-1">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                    {exp.responsibilities.length > 3 && (
                      <li className="text-gray-500 dark:text-gray-500 text-sm">
                        + {exp.responsibilities.length - 3} more responsibilities
                      </li>
                    )}
                  </ul>
                  {exp.achievement && (
                    <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 flex items-start gap-2">
                      {React.createElement(FiAwardIcon as any, { className: "text-yellow-500 mt-0.5 flex-shrink-0" })}
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        <span className="font-semibold">Achievement:</span> {exp.achievement}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;