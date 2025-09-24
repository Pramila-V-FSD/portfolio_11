import { FaGithub, FaLinkedin } from "react-icons/fa";
import siteConfig from "../config/siteConfig";

export default function Navbar() {
  return (
    <nav className="bg-white/90 backdrop-blur shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#hero" className="text-lg md:text-xl font-bold text-gray-800 hover:text-blue-700">
          {siteConfig.name}
        </a>

        <div className="flex items-center gap-6">
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#skills" className="hover:text-blue-600">Skills</a>
          <a href="#projects" className="hover:text-blue-600">Projects</a>
          <a href="#certifications" className="hover:text-blue-600">Certifications</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>

          {/* Icons */}
          <a href={siteConfig.github} target="_blank" rel="noreferrer" className="text-xl hover:text-gray-900">
            <FaGithub />
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="text-xl hover:text-blue-700">
            <FaLinkedin />
          </a>

          <a href={siteConfig.resumePath} target="_blank" rel="noreferrer"
             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
