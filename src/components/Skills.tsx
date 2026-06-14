import React from 'react';
import { IconType } from 'react-icons';
import { 
  SiReact, SiNextdotjs, SiNodedotjs, SiGraphql, SiDotnet, 
  SiTypescript, SiJavascript,
  SiGit, SiRedis, SiDocker
} from 'react-icons/si';

interface Skill {
  name: string;
  icon?: IconType;
  color: string;
}

interface SkillCategory {
  name: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    name: "Frontend & Frameworks",
    skills: [
      { name: "ReactJS", icon: SiReact, color: "#61DAFB" },
      { name: "NextJs", icon: SiNextdotjs, color: "#000000" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Angular", color: "#DD0031" }
    ]
  },
  {
    name: "Backend & API",
    skills: [
      { name: ".NET Core", icon: SiDotnet, color: "#512BD4" },
      { name: "NodeJs", icon: SiNodedotjs, color: "#339933" },
      { name: "Apollo-GraphQL", icon: SiGraphql, color: "#E10098" },
      { name: "REST API", color: "#FF6B6B" }
    ]
  },
  {
    name: "Cloud & DevOps",
    skills: [
    //   { name: "Azure", icon: SiMicrosoftazure, color: "#0078D4" },
    //   { name: "AWS", icon: SiAmazonaws, color: "#FF9900" },
      { name: "Azure DevOps", color: "#0078D4" },
      { name: "Microservices", color: "#6C5CE7" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" }
    ]
  },
  {
    name: "Databases & Tools",
    skills: [
      { name: "SQL Server", color: "#CC2927" },
      { name: "DynamoDB", color: "#4053D6" },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
      { name: "Git", icon: SiGit, color: "#F05032" }
    ]
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="bg-white dark:bg-gray-800">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">Technical Skills</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
          <p className="section-subtitle">Expertise across modern full-stack technologies</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 shadow-md card-hover">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 pb-2 border-b-2 border-teal-600">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                    {skill.icon && React.createElement(skill.icon as any, { className: "text-xl", style: { color: skill.color } })}
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <div className="inline-flex flex-wrap justify-center gap-3">
            <span className="px-4 py-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full text-sm font-semibold">ASP.NET MVC</span>
            <span className="px-4 py-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full text-sm font-semibold">Web API</span>
            <span className="px-4 py-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full text-sm font-semibold">Entity Framework</span>
            <span className="px-4 py-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full text-sm font-semibold">jQuery</span>
            <span className="px-4 py-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full text-sm font-semibold">CI/CD Pipelines</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;