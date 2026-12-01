
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Code2,
  ArrowUpRight,
} from "lucide-react";

import { FaLinkedin } from "react-icons/fa";

export default function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const items = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/project" },
    { name: "Experience", path: "/experience" },
    { name: "Certificates", path: "/certificates" },
    { name: "Achievements", path: "/achievements" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full relative
      bg-[#080b16]/90 backdrop-blur-xl
      border-b border-white/10
      animate-fade-in-up">

      {/* Animated Bottom Glow */}
      <div className="absolute bottom-0 left-0 w-full h-[1px]
        bg-gradient-to-r from-transparent via-blue-500 to-purple-500
        opacity-70 animate-pulse pointer-events-none"
      />

      <nav className="max-w-7xl mx-auto px-2 sm:px-4 h-20
        flex items-center justify-between">

        {/* Animated Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 group shrink-0"
        >
          <div className="relative w-11 h-11 flex items-center justify-center">

            {/* Soft Glow */}
            <div className="absolute inset-[-4px] rounded-full
              bg-gradient-to-r from-blue-500/40 via-purple-500/40 to-cyan-400/40
              blur-md animate-pulse"
            />

            {/* Outer Orbital Ring */}
            <div className="absolute inset-0 rounded-full
              border border-blue-400/50
              border-t-cyan-300 border-r-purple-400
              animate-[spin_5s_linear_infinite]"
            />

            {/* Inner Orbital Ring */}
            <div className="absolute inset-[3px] rounded-full
              border border-purple-400/40
              border-b-blue-400 border-l-transparent
              animate-[spin_7s_linear_infinite_reverse]"
            />

            {/* Orbiting Light */}
            <div className="absolute inset-[-2px]
              animate-[spin_4s_linear_infinite]">
              <span className="absolute top-0 left-1/2 -translate-x-1/2
                w-1.5 h-1.5 rounded-full bg-cyan-300
                shadow-[0_0_10px_3px_rgba(34,211,238,0.6)]"
              />
            </div>

            {/* Center SN */}
            <div className="relative z-10 w-9 h-9 rounded-full
              bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700
              border border-white/20
              flex items-center justify-center
              shadow-[0_0_15px_rgba(99,102,241,0.45)]
              group-hover:scale-110 group-hover:rotate-12
              transition-all duration-500"
            >
              <span className="text-white text-sm font-extrabold tracking-wide
                group-hover:scale-110 transition-transform duration-300">
                SN
              </span>
            </div>
          </div>

          {/* Logo Text */}
          <div>
            <h1 className="text-white text-xl font-bold tracking-wide
              group-hover:text-blue-400 group-hover:translate-x-1
              transition-all duration-300">
              Sampa<span className="text-blue-400">.</span>
            </h1>

            <p className="text-gray-500 text-xs tracking-widest
              group-hover:text-gray-300 transition-colors duration-300">
              DEVELOPER PORTFOLIO
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {items.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              style={{ animationDelay: `${index * 70}ms` }}
              className={`relative px-3 py-2 rounded-lg text-sm font-medium
                transition-all duration-300 hover:-translate-y-1
                animate-fade-in-up
                ${
                  isActive(item.path)
                    ? "text-blue-400 bg-blue-500/10"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
            >
              {item.name}

              {/* Animated Active Underline */}
              {isActive(item.path) && (
                <span className="absolute bottom-0 left-3 right-3
                  h-0.5 bg-gradient-to-r from-blue-400 to-purple-500
                  rounded-full animate-pulse"
                />
              )}
            </Link>
          ))}
        </div>

        {/* GitHub & LinkedIn Buttons */}
        <div className="hidden lg:flex items-center gap-3">

          {/* GitHub */}
          <a
            href="https://github.com/Sampa321"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub"
            className="group w-11 h-11 flex items-center justify-center
              rounded-xl bg-white/5 border border-white/10
              hover:bg-blue-500/15 hover:border-blue-400/50
              hover:-translate-y-1 hover:scale-110 hover:rotate-6
              transition-all duration-300
              shadow-lg hover:shadow-blue-500/30"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
              alt="GitHub"
              className="w-6 h-6 invert
                group-hover:scale-125 transition-transform duration-300"
            />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/sampa-nayak-5486a235a/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
            className="group w-11 h-11 flex items-center justify-center
              rounded-xl bg-white/5 border border-white/10 text-white
              hover:bg-blue-500/15 hover:border-blue-400/50
              hover:-translate-y-1 hover:scale-110 hover:-rotate-6
              transition-all duration-300
              shadow-lg hover:shadow-blue-500/30"
          >
            <FaLinkedin
              size={25}
              className="group-hover:scale-125 transition-transform duration-300"
            />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white p-2 rounded-lg
            hover:bg-blue-500/15 hover:text-blue-400
            hover:scale-110 transition-all duration-300"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X size={27} className="animate-fade-in-up" />
          ) : (
            <Menu size={27} className="animate-fade-in-up" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden border-t border-white/10 bg-[#0c1020]
          px-5 overflow-hidden transition-all duration-500 ease-in-out
          ${
            menuOpen
              ? "max-h-[500px] py-5 opacity-100"
              : "max-h-0 py-0 opacity-0 pointer-events-none"
          }`}
      >
        <div className="space-y-2">
          {items.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              style={{ animationDelay: `${index * 60}ms` }}
              className={`flex items-center justify-between px-4 py-3
                rounded-lg transition-all duration-300
                hover:translate-x-2 hover:pl-6
                ${
                  isActive(item.path)
                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                }
                ${menuOpen ? "animate-fade-in-up" : ""}`}
            >
              {item.name}

              {isActive(item.path) && (
                <Code2 size={17} className="animate-pulse" />
              )}
            </Link>
          ))}

          {/* Mobile GitHub Button */}
          <a
            href="https://github.com/Sampa321"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 mt-4 py-3
              rounded-lg bg-gradient-to-r from-blue-600 to-purple-600
              text-white font-semibold
              hover:shadow-lg hover:shadow-blue-500/30
              hover:scale-[1.02] transition-all duration-300"
          >
            <Code2 size={18} />
            Visit GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
