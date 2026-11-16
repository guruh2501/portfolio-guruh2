import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
  FaNodeJs,
} from "react-icons/fa";
import { SiTailwindcss, SiVite, SiPostgresql } from "react-icons/si";
import { TbApi } from "react-icons/tb";

const Skills = () => {
  const skills = [
    {
      icon: FaHtml5,
      name: "HTML",
      description: "WEB STRUCTURE",
      color: "text-orange-500",
    },
    {
      icon: FaCss3Alt,
      name: "CSS",
      description: "WEB STYLING",
      color: "text-blue-500",
    },
    {
      icon: FaJs,
      name: "JavaScript",
      description: "PROGRAMMING",
      color: "text-yellow-400",
    },
    {
      icon: FaReact,
      name: "React",
      description: "UI LIBRARY",
      color: "text-cyan-400",
    },
    {
      icon: SiTailwindcss,
      name: "Tailwind",
      description: "CSS FRAMEWORK",
      color: "text-cyan-400",
    },
    {
      icon: SiVite,
      name: "Vite",
      description: "BUILD TOOL",
      color: "text-purple-400",
    },
    {
      icon: FaBootstrap,
      name: "Bootstrap",
      description: "CSS FRAMEWORK",
      color: "text-purple-500",
    },
    {
      icon: TbApi,
      name: "REST API",
      description: "API DEVELOPMENT",
      color: "text-sky-500",
    },
    {
      icon: FaGitAlt,
      name: "Git",
      description: "VERSION CONTROL",
      color: "text-orange-500",
    },
    {
      icon: FaGithub,
      name: "GitHub",
      description: "CODE HOSTING",
      color: "dark:text-white text-gray-900",
    },
    {
      icon: FaNodeJs,
      name: "Node.js",
      description: "RUNTIME",
      color: "text-green-500",
    },
    {
      icon: SiPostgresql,
      name: "PostgreSQL",
      description: "DATABASE",
      color: "text-blue-400",
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen py-20 px-6 flex items-center -scroll-mt-12"
    >
      <div className="container mx-auto max-w-5xl">
        {/* Heading */}
        <div className="text-center mb-24" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase dark:text-red-300 text-red-600 bgskybl">
              My Skills
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900">
            Skills &{" "}
            <span className="text-red-600 dark:text-red-400">Technologies</span>
          </h2>

          <p className="mt-4 max-w-xl mx-auto leading-relaxed dark:text-gray-400 text-gray-600">
            Technologies and tools that I use to build modern web applications.
          </p>
        </div>

        {/* Skills */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
          data-aos="fade-up"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <div
                key={index}
                className="group h-28 rounded-lg border dark:border-gray-700 border-gray-200 dark:bg-[#111111] bg-white flex flex-col items-center justify-center text-center hover:border-red-500 dark:hover:border-red-500 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(239,68,68,0.15)] transition-all duration-300"
              >
                <Icon
                  className={`text-2xl mb-2 group-hover:scale-110 transition-transform duration-300 ${skill.color}`}
                />

                <h3 className="text-xs font-semibold dark:text-white text-gray-900">
                  {skill.name}
                </h3>

                <p className="text-[8px] tracking-wider mt-1 dark:text-gray-500 text-gray-400">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
