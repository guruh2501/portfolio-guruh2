import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t bg-linear-to-br from-red-400 to-white dark:bg-linear-to-br dark:from-red-950 dark:to-black py-6">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="items-center">
          <h3 className="text-3xl text-red-500 font-bold ">
            <a href="#home">Portfolio</a>
          </h3>
          <p className="text-xs dark:text-white text-black">
            Frontend Developer
          </p>
        </div>
        <div className="flex gap-4">
          <a
            href="https://github.com/guruh2501"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition-colors dark:text-white text-black"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/guruh-guniawan-b85289338/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition-colors dark:text-white text-black"
          >
            <FaLinkedin size={20} />
          </a>
        </div>
        <p className="text-xs dark:text-white text-black flex items-center gap-1">
          {currentYear} By{" "}
          <span className="font-semibold text-red-500 ">Guruh Guniawan</span>
        </p>
      </div>
      <div className="h-24"></div>
    </footer>
  );
};

export default Footer;
