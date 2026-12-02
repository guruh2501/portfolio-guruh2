import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import about from "../assets/about.png";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-20 px-4 sm:px-6 overflow-hidden relative -scroll-mt-12"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10 mb-4">
        <div
          className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left"
          data-aos="fade-right"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase dark:text-red-300 text-red-600">
              About Me
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 dark:text-white text-gray-900 leading-tigh ">
            Turning Ideas Into{" "}
            <span className="text-red-600 dark:text-red-400 block">
              Digital Reality
            </span>
          </h2>
          <p className="text-base lg:text-lg mb-8 leading-relaxed dark:text-gray-300 text-gray-700 max-w-xl">
            Hi! I'm Guruh Guniawan, an Information Technology graduate who
            enjoys building websites and exploring the world of web development.
            I'm passionate about creating digital experiences that are
            functional, responsive, and user-friendly. <br /> <br />
            I'm continuously developing my skills in both Frontend and Backend
            development, strengthening my logical thinking and problem-solving
            abilities. I also leverage AI tools to support my learning process,
            explore new ideas, and improve the way I approach development
            challenges.
            <br /> <br />
            My goal is to become a Full-Stack Developer with the ability to
            build complete web applications, from intuitive user interfaces to
            reliable backend systems. I'm always eager to learn, experiment, and
            grow through every project I build.
          </p>
          <div>
            <a href="#contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                data-aos="fade-up"
                data-aos-delay="300"
                className="group inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-white font-semibold bg-linear-to-r from-red-600 to-red-800 hover:shadow-[0_0_40px_rgba(220,38,38,0.7)] transition-all duration-300"
              >
                Let's Talk
                <ArrowRight size={18} />
              </motion.button>
            </a>
          </div>
        </div>
        <div
          className="relative order-1 lg:order-2 flex justify-center"
          data-aos="fade-left"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 shrink-0 ">
            <div className="absolute inset-0 bg-linear-to-r from-red-600 to-red-800 rounded-[40%_60%_60%/40%_60%_70%] filter blur-xl opacity-40 animate-pulse"></div>

            <div className="absolute inset-0 bg-linear-to-r from-red-600 to-red-800 rounded-[40%_60%_60%/40%_60%_70%] transform rotate-3 scale-105"></div>
            <img
              src={about}
              alt="About"
              className="relative z-10 rounded-[40%_60%_60%/40%_60%_70%] shadow-2xl w-full h-auto object-cover border-2 border-red-500/30 backdrop-blur-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
