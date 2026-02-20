import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-black text-white px-6 py-4 border-b border-gray-800 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-orange-500 rounded-md flex items-center justify-center font-bold text-black">
            H
          </div>
          <h1 className="text-xl font-bold tracking-wide">
            IRON<span className="text-orange-500">FORGE</span>
          </h1>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
          <Link to="/" className="hover:text-orange-500 transition">
            HOME
          </Link>
          <Link to="/faqs" className="hover:text-orange-500 transition">
            QUESTIONS
          </Link>
          <Link to="/apply" className="hover:text-orange-500 transition">
            OUR PROGRAMS
          </Link>
          <Link to="/results" className="hover:text-orange-500 transition">
            RESULTS
          </Link>
          <Link to="/about" className="hover:text-orange-500 transition">
            COACH
          </Link>
          <Link to="/blog" className="hover:text-orange-500 transition">
            BLOGS
          </Link>
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Link
            to="/apply"
            className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-5 py-2 rounded-md transition"
          >
            APPLY NOW
          </Link>
        </div>

        {/* Mobile Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Smooth Overlay Dropdown */}
      <div
        className={`absolute top-full left-0 w-full bg-black border-t border-gray-800 transition-all duration-300 ease-in-out 
        ${isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"}`}
      >
        <div className="py-8 px-6 space-y-6 text-center text-sm font-medium tracking-wide">

          <Link onClick={() => setIsOpen(false)} to="/" className="block hover:text-orange-500 transition">
            HOME
          </Link>

          <Link onClick={() => setIsOpen(false)} to="/faqs" className="block hover:text-orange-500 transition">
            QUESTIONS
          </Link>

          <Link onClick={() => setIsOpen(false)} to="/apply" className="block hover:text-orange-500 transition">
            OUR PROGRAMS
          </Link>

          <Link onClick={() => setIsOpen(false)} to="/results" className="block hover:text-orange-500 transition">
            RESULTS
          </Link>

          <Link onClick={() => setIsOpen(false)} to="/about" className="block hover:text-orange-500 transition">
            COACH
          </Link>
          <Link onClick={() => setIsOpen(false)} to="/blog" className="block hover:text-orange-500 transition">
            BLOGS
          </Link>

          <Link
            onClick={() => setIsOpen(false)}
            to="/apply"
            className="block bg-orange-500 hover:bg-orange-600 text-black font-semibold px-5 py-2 rounded-md transition"
          >
            APPLY NOW
          </Link>

        </div>
      </div>
    </nav>
  );
}