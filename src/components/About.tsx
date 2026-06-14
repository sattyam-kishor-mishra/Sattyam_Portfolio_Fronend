import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-white dark:bg-gray-800">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">About Me</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Aspiring to elevate my career to a Senior .NET Full Stack developer, I am passionate about harnessing my extensive experience in .NET technology, ReactJs, NextJs, NodeJs with Apollo-GraphQL development to innovate and lead in a technologically-driven environment.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              With a proven track record in developing scalable, cloud-based applications, I am adept at creating robust solutions using the .NET Core Framework, C#, ReactJs, NextJs, NodeJs, Apollo-GraphQL and various JavaScript/Typescript frameworks.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              My goal is to deliver exceptional value through strategic leadership, technical expertise, and a strong commitment to collaboration and mentorship, thereby contributing significantly to team's mission of making an impact that matters.
            </p>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Experience</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">9.5+ Years</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Projects</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">20+</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Technologies</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">30+</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Certifications</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">Multiple</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;