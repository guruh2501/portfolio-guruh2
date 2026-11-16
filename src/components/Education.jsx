import { GraduationCap, School } from "lucide-react";
import unpam from "../assets/education-unpam.jpg";
import smk from "../assets/education-smk.jpg";

const Education = () => {
  const educations = [
    {
      year: "2020 — 2024",
      title: "Universitas Pamulang",
      degree: "Bachelor's Degree in Informatics Engineering",
      description:
        "Studied programming, database management, computer networks, operating systems, artificial intelligence, and decision support systems.",
      score: "GPA: 3.34 / 4.00",
      image: unpam,
      icon: GraduationCap,
    },
    {
      year: "2017 — 2020",
      title: "SMK Negeri 1 Cipanas",
      degree: "Computer and Network Engineering",
      description:
        "Studied computer networking fundamentals, network installation and configuration, networking devices, operating systems, and computer technology.",
      score: "Final Score: 83.4",
      image: smk,
      icon: School,
    },
  ];

  return (
    <section
      id="education"
      className="min-h-screen w-full max-w-full py-20 px-4 sm:px-6 flex items-center -scroll-mt-12 overflow-x-clip"
    >
      <div className="w-full max-w-5xl mx-auto min-w-0">
        {/* Heading */}
        <div className="text-center mb-16 sm:mb-20" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>

            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase dark:text-red-300 text-red-600">
              My Education
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900">
            Education &{" "}
            <span className="text-red-600 dark:text-red-400">Background</span>
          </h2>

          <p className="mt-4 max-w-xl mx-auto leading-relaxed dark:text-gray-400 text-gray-600">
            My educational journey and academic background that helped build my
            foundation in technology.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative w-full min-w-0">
          {/* Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-red-500/40 sm:-translate-x-1/2"></div>

          <div className="space-y-12 sm:space-y-16">
            {educations.map((education, index) => {
              const Icon = education.icon;

              return (
                <div
                  key={education.title}
                  className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12 items-center w-full min-w-0"
                  data-aos={index === 0 ? "fade-right" : "fade-left"}
                >
                  {/* Timeline Icon */}
                  <div className="absolute left-4 sm:left-1/2 top-8 -translate-x-1/2 z-20">
                    <div className="w-9 h-9 rounded-full bg-white dark:bg-[#111111] border-2 border-red-500 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.25)]">
                      <Icon
                        size={17}
                        className="text-red-500 dark:text-red-400"
                      />
                    </div>
                  </div>

                  {/* Desktop Image */}
                  <div
                    className={`hidden sm:block min-w-0 ${
                      index === 0 ? "sm:col-start-1" : "sm:col-start-2"
                    }`}
                  >
                    <div className="group relative overflow-hidden rounded-lg border dark:border-gray-700 border-gray-200 dark:bg-[#111111] bg-white">
                      <img
                        src={education.image}
                        alt={education.title}
                        className={`w-full h-80 lg:h-96 object-cover transition-transform duration-500 group-hover:scale-105 ${
                          index === 1 ? "object-top" : "object-center"
                        }`}
                      />

                      {/* Image Overlay */}
                      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>

                      {/* Year */}
                      <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-red-500/90 text-white backdrop-blur-sm">
                          {education.year}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`pl-12 sm:pl-0 min-w-0 w-full ${
                      index === 0
                        ? "sm:col-start-2 sm:row-start-1"
                        : "sm:col-start-1 sm:row-start-1"
                    }`}
                  >
                    <div className="group w-full min-w-0 p-4 sm:p-6 rounded-lg border dark:border-gray-700 border-gray-200 dark:bg-[#111111] bg-white hover:border-red-500 dark:hover:border-red-500 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(239,68,68,0.15)] transition-all duration-300">
                      {/* Mobile Image */}
                      <div className="sm:hidden mb-5 overflow-hidden rounded-lg border dark:border-gray-700 border-gray-200">
                        <img
                          src={education.image}
                          alt={education.title}
                          className={`w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105 ${
                            index === 1 ? "object-[center_0%]" : "object-center"
                          }`}
                        />
                      </div>

                      {/* Year */}
                      <span className="text-xs sm:text-sm font-semibold tracking-wider text-red-600 dark:text-red-400">
                        {education.year}
                      </span>

                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl font-bold mt-2 dark:text-white text-gray-900 ">
                        {education.title}
                      </h3>

                      {/* Degree */}
                      <p className="mt-1 text-sm sm:text-base font-medium dark:text-gray-300 text-gray-700">
                        {education.degree}
                      </p>

                      {/* Description */}
                      <p className="mt-4 text-sm leading-relaxed dark:text-gray-400 text-gray-600">
                        {education.description}
                      </p>

                      {/* Score */}
                      <div className="mt-5 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20">
                        <GraduationCap
                          size={17}
                          className="shrink-0 text-red-500 dark:text-red-400"
                        />

                        <span className="text-sm font-semibold text-red-600 dark:text-red-400">
                          {education.score}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
