import React from "react";
import { Lock } from "lucide-react";
import { Link } from "react-router-dom";

export default function FinalCTA() {
  return (
    <section className="relative w-full py-28 px-6 text-white overflow-hidden">

      {/* Background Blend */}
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-orange-200/10 via-black to-orange-100/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,237,213,0.15),transparent_70%)]" />

      <div className="relative max-w-4xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          YOUR TRANSFORMATION <br />
          <span className="text-orange-500">STARTS NOW</span>
        </h2>

        {/* Subtext */}
        <p className="text-gray-300 text-lg md:text-xl mb-10 leading-relaxed">
          Spots are strictly limited to ensure maximum client success.
          Don’t let another month pass without seeing the results you deserve.
        </p>

        {/* CTA Button */}
        <button className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 text-white font-semibold px-10 py-4 rounded-lg text-lg tracking-wide shadow-lg hover:shadow-orange-500/40">
         <Link to="/form">BOOK YOUR STRATEGY CALL</Link> 
        </button>

        {/* Trust Line */}
        <div className="flex items-center justify-center gap-2 mt-6 text-gray-400 text-sm">
          <Lock className="w-4 h-4" />
          <span>No obligation. 100% Confidential.</span>
        </div>

      </div>
    </section>
  );
}