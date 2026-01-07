import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        {/* Name */}
        <h2 className="text-xl font-semibold text-purple-500">
          Ashish Gautam
        </h2>

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
            { name: "Contact", id: "contact" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="flex flex-wrap justify-center gap-6 mt-6">
          <a
            href="https://github.com/ashishgautam484"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl hover:text-purple-500 hover:scale-110 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/ashish-gautam-58925b2b2/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl hover:text-purple-500 hover:scale-110 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://www.instagram.com/ashish.gautam_/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl hover:text-purple-500 hover:scale-110 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl hover:text-purple-500 hover:scale-110 transition"
          >
            <FaFacebook />
          </a>

          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl hover:text-purple-500 hover:scale-110 transition"
          >
            <FaTwitter />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-400 mt-6">
          © {new Date().getFullYear()} Ashish Gautam. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
