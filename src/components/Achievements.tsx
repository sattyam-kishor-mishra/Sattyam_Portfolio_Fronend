import React from 'react';
import { IconType } from 'react-icons';
import { FiAward, FiTrendingUp, FiZap } from 'react-icons/fi';

interface Achievement {
  icon: IconType;
  title: string;
  description: string;
  color: string;
}

const achievementsList: Achievement[] = [
  {
    icon: FiTrendingUp,
    title: "Client Retention Boost",
    description: "Pioneered a B2C web application using ReactJs, NodeJs, GraphQL and .NET Core, improving Flights and Hotels search and booking processes, resulting in a 20% uplift in client retention.",
    color: "from-green-400 to-emerald-500"
  },
  {
    icon: FiZap,
    title: "Operational Efficiency",
    description: "Instrumental in developing a Hotel contract negotiation system, which slashed manual processing by half (50% reduction) and significantly boosted operational efficiency.",
    color: "from-blue-400 to-cyan-500"
  },
  {
    icon: FiAward,
    title: "Cloud & Microservices Adoption",
    description: "Spearheaded the adoption of cloud technologies and microservices, leading to more scalable, reliable, and maintainable software systems across multiple projects.",
    color: "from-purple-400 to-pink-500"
  }
];

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="bg-gray-50 dark:bg-gray-900">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">Key Achievements</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
          <p className="section-subtitle">Recognized contributions delivering measurable business impact</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {achievementsList.map((achievement, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover">
              <div className={`w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-xl flex items-center justify-center mb-4`}>
                {React.createElement(achievement.icon as any, { className: "text-white text-2xl" })}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{achievement.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{achievement.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 p-6 bg-teal-50 dark:bg-teal-900/20 rounded-xl border border-teal-100 dark:border-teal-800">
          <p className="text-center text-gray-700 dark:text-gray-300">
            <span className="font-semibold">🏆 Additional Recognition:</span> Led teams in adopting DevOps practices including fully automated CI/CD pipelines in Microsoft Azure DevOps, enhancing project delivery and quality.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Achievements;