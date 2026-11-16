import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact2 from "./components/Contact2";
import Education from "./components/Education";
import Footer from "./components/Footer";

const App = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 50,
    });
    document.documentElement.classList.add("dark");
  }, []);
  useEffect(() => {
    AOS.refresh();
  }, [darkMode]);

  const toogleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle("dark");
  };
  return (
    <div
      className={
        darkMode
          ? `bg-linear-to-br from-gray-900 via-[#2e0d10] to-red-900 min-h-screen`
          : `bg-linear-to-br from-gray-50 to-red-50 min-h-screen`
      }
    >
      <Navbar darkMode={darkMode} toogleDarkMode={toogleDarkMode} />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact2 />
      <Footer />
    </div>
  );
};

export default App;
