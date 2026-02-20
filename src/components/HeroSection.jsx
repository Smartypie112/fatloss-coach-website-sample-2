import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="w-full bg-black text-white px-6 py-8">
      <div className="max-w-7xl mx-auto">

        {/* Top Badge */}
        <div className="inline-flex items-center bg-orange-500/10 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-md text-xs tracking-wide font-semibold mb-8">
          ● ACCEPTING NEW CLIENTS FOR MARCH
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight max-w-4xl">
          LOSE <span className="text-orange-500">10–15KG</span> <br />
          WITHOUT LIVING <br />
          IN THE GYM.
        </h1>

        {/* Sub Text */}
        <p className="mt-8 text-gray-400 text-lg max-w-2xl leading-relaxed">
          A structured 12-week fat-loss system designed for busy men who want
          real results without extreme dieting, endless cardio, or sacrificing
          their lifestyle.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4">

          {/* Primary CTA */}
          <Link
            to="/analyser"
            className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-8 py-4 rounded-md transition flex items-center justify-center gap-2"
          >
            GIVE FREE TEST
            <ArrowRight size={18} />
          </Link>

          {/* Secondary CTA */}
          <Link
            to="/results"
            className="border border-gray-700 hover:border-orange-500 hover:text-orange-500 px-8 py-4 rounded-md transition text-center"
          >
            SEE CLIENT RESULTS
          </Link>
        </div>

        {/* Social Proof */}
        <div className="mt-12 flex items-center gap-4 text-gray-400 text-sm">
          <div className="flex -space-x-3">
            <img
              src="https://i.pravatar.cc/40?img=1"
              alt=""
              className="w-10 h-10 rounded-full border-2 border-black"
            />
            <img
              src="https://i.pravatar.cc/40?img=2"
              alt=""
              className="w-10 h-10 rounded-full border-2 border-black"
            />
            <img
              src="https://i.pravatar.cc/40?img=3"
              alt=""
              className="w-10 h-10 rounded-full border-2 border-black"
            />
          </div>
          <span>
            <span className="text-white font-semibold">+300</span> Men Transformed This Year
          </span>
        </div>

      </div>
    </section>
  );
}