import { useEffect, useRef } from "react";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";

import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const Projects = () => {
  const scrollRef = useRef(null);

  const projectsData = [
    {
      id: 1,
      image: project1,
      title: "Red Portfolio Website",
      desc: "A modern and responsive personal portfolio website featuring an interactive design and smooth user experience.",
      tags: ["React.js", "Tailwind CSS", "Vite"],
      github: "https://github.com/guruh2501/portfolio-guruh2",
      demo: "https://portfolio-guruh2.vercel.app",
    },
    {
      id: 2,
      image: project2,
      title: "Computer Networking Lab",
      desc: "An interactive learning platform documenting my hands-on experience in computer networking, featuring LAN simulations, network configurations, and practical networking tutorials.",
      tags: ["React.js", "Tailwind CSS", "Vite"],
      github: "https://github.com/guruh2501/portfolio-tkj",
      demo: "https://portfolio-tkj.vercel.app/",
    },
    {
      id: 3,
      image: project3,
      title: "Work Experience Showcase",
      desc: "A responsive personal website documenting my work experience across manufacturing, retail, and delivery services, featuring scroll animations, photo documentation, and a skills overview.",
      tags: ["React.js", "Tailwind CSS", "Vite"],
      github: "https://github.com/guruh2501/portfolio-kerja",
      demo: "https://portfolio-kerja.vercel.app/",
    },
    {
      id: 4,
      image: project4,
      title: "Cinema Seat Booking Website",
      desc: "An interactive cinema ticket booking website featuring a visual seat selection system, allowing users to choose available seats and experience a simple, user-friendly booking interface.",
      tags: ["React.js", "Tailwind CSS", "Vite"],
      imagePosition: "object-[center_70%]",
      github: "https://github.com/guruh2501/bioskop-app",
      demo: "https://bioskop-app-theta.vercel.app",
    },
    {
      id: 5,
      image: project5,
      title: "Contact Management App",
      desc: "A full-stack contact management application featuring CRUD functionality, allowing users to add, view, edit, and delete contact data with MongoDB as the database.",
      tags: ["Node.js", "Express.js", "MongoDB", "EJS"],
      imagePosition: "object-[center-left]",
      github: "https://github.com/guruh2501/app-contact",
      demo: "https://app-contact-beta.vercel.app/",
    },
  ];

  // infinite loop
  const infiniteProjects = [...projectsData, ...projectsData, ...projectsData];

  useEffect(() => {
    const slider = scrollRef.current;

    if (!slider) return;

    slider.scrollLeft = slider.scrollWidth / 3;
  }, []);

  const handleInfiniteScroll = () => {
    const slider = scrollRef.current;

    if (!slider) return;

    const oneSetWidth = slider.scrollWidth / 3;

    if (slider.scrollLeft < oneSetWidth * 0.5) {
      slider.scrollLeft += oneSetWidth;
    } else if (slider.scrollLeft >= oneSetWidth * 1.5) {
      slider.scrollLeft -= oneSetWidth;
    }
  };

  // Navigasi tombol
  const handleScroll = (direction) => {
    const slider = scrollRef.current;

    if (!slider) return;

    slider.scrollBy({
      left: direction === "left" ? -slider.clientWidth : slider.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-20 lg:-scroll-mt-15"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-14 relative z-10">
        {/* Header */}
        <div
          className="flex items-center justify-between mb-10"
          data-aos="fade-down"
          data-aos-duration="800"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900">
            My <span className="text-red-500 dark:text-red-400">Projects</span>
          </h2>

          {/* Navigation */}
          <div className="flex gap-3">
            <button
              onClick={() => handleScroll("left")}
              aria-label="Previous projects"
              className="p-3 rounded-full border-2 transition-all duration-300
                dark:border-zinc-200 border-gray-800
                dark:text-white text-gray-800
                hover:border-red-500 hover:bg-red-500/10
                hover:text-red-500 active:scale-95"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={() => handleScroll("right")}
              aria-label="Next projects"
              className="p-3 rounded-full border-2 transition-all duration-300
                dark:border-zinc-200 border-gray-800
                dark:text-white text-gray-800
                hover:border-red-500 hover:bg-red-500/10
                hover:text-red-500 active:scale-95"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll */}
        <div
          ref={scrollRef}
          onScroll={handleInfiniteScroll}
          className="flex gap-6 overflow-x-auto overflow-y-hidden w-full px-1 pb-4 scrollbar-none snap-x snap-mandatory"
        >
          {infiniteProjects.map((project, index) => (
            <div
              key={project.id}
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={index * 100}
              className="
                shrink-0
                w-full
                md:w-[calc(50%-12px)]
                lg:w-[calc(33.333%-16px)]
                group
                rounded-3xl
                overflow-hidden
                border-2
                transition-all
                duration-300
                snap-start
                dark:border-zinc-800/60
                border-gray-100
                dark:bg-zinc-900/40
                bg-white
                hover:border-red-500/50
                dark:hover:border-red-500/50
                hover:shadow-[0_20px_40px_rgba(220,38,38,0.15)]
              "
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video bg-gray-100 dark:bg-zinc-800">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className={`w-full h-full object-cover ${project.imagePosition || "object-center"} transition-transform duration-500 group-hover:scale-105`}
                />

                <div className="absolute inset-0 bg-linear-to-r from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col min-h-50">
                <div>
                  <h3 className="text-lg font-bold mb-2 dark:text-white text-gray-900 group-hover:text-red-400 transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-xs leading-relaxed mb-4 dark:text-gray-400 text-gray-600 line-clamp-2">
                    {project.desc}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium px-2.5 py-0.5 rounded-full font-mono
                        dark:bg-red-500/10 bg-red-500/5
                        dark:text-red-300 text-red-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4 pt-3 border-t dark:border-zinc-800/80 border-gray-100 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors duration-300 dark:text-gray-400 text-gray-600 dark:hover:text-white hover:text-black"
                  >
                    <FaGithub size={14} />
                    Code
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors duration-300 dark:text-gray-400 text-gray-600 dark:hover:text-white hover:text-black"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
