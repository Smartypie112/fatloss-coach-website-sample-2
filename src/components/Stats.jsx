import React from "react";
import { Award, Users, TrendingDown, Star } from "lucide-react";

export default function Stats() {
  return (
    <section className="w-full bg-black text-white py-24 px-6 border-t border-gray-900">
      <div className="max-w-6xl mx-auto text-center">

        {/* Top Tag */}
        <div className="inline-block mb-6 px-5 py-2 text-sm font-medium tracking-wide rounded-md bg-orange-500/10 text-orange-400 border border-orange-500/30">
          PROVEN RESULTS
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight max-w-3xl mx-auto">
          Real Results. <span className="text-orange-500">No Guesswork.</span>
        </h2>

        {/* Subheading */}
        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
          Helping busy men transform their body, confidence, and lifestyle
          without extreme diets or endless cardio.
        </p>

        {/* Stats Grid */}
        <div className="mt-16 grid md:grid-cols-4 gap-8">

          {/* Clients */}
          <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition duration-300">
            <Users className="w-8 h-8 text-orange-500 mx-auto mb-4" />
            <h3 className="text-3xl font-bold">300+</h3>
            <p className="mt-2 text-gray-400 font-medium">
              Men Transformed
            </p>
          </div>

          {/* Weight Lost */}
          <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition duration-300">
            <TrendingDown className="w-8 h-8 text-orange-500 mx-auto mb-4" />
            <h3 className="text-3xl font-bold">2,100+ KG</h3>
            <p className="mt-2 text-gray-400 font-medium">
              Total Weight Lost
            </p>
          </div>

          {/* Success Rate */}
          <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition duration-300">
            <Star className="w-8 h-8 text-orange-500 mx-auto mb-4" />
            <h3 className="text-3xl font-bold">91%</h3>
            <p className="mt-2 text-gray-400 font-medium">
              Client Success Rate
            </p>
          </div>

          {/* Experience */}
          <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition duration-300">
            <Award className="w-8 h-8 text-orange-500 mx-auto mb-4" />
            <h3 className="text-3xl font-bold">5+ Years</h3>
            <p className="mt-2 text-gray-400 font-medium">
              Coaching Experience
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}