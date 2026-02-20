import React from "react";
import { Link } from "react-router-dom";

export default function Results() {
  return (
    <section className="w-full bg-[#070d17] py-20 px-6 text-white">
      <div className="max-w-6xl mx-auto">

        {/* Top Label */}
        <p className="text-orange-500 uppercase tracking-widest text-sm text-center">
          Success Stories
        </p>

        {/* Heading */}
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4">
          REAL MEN.{" "}
          <span className="text-orange-500">REAL RESULTS.</span>
        </h2>

        {/* Cards */}
        <div className="grid gap-8 mt-16 sm:grid-cols-2 lg:grid-cols-3">

          <ResultCard
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6pdADVCt-Nq5q-2UHQbosqLImbJTT4mOHJynzEQ8opA&s=10"
            weeks="16 Weeks"
            name="Michael T."
            role="Software Engineer, 34"
            result="-14kg"
            quote="I thought I was too busy to get in shape. The structure of this program made it impossible to fail. Best investment I've made."
          />

          <ResultCard
            image="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"
            weeks="12 Weeks"
            name="David R."
            role="Sales Director, 42"
            result="-11kg"
            quote="Finally a program that understands a busy schedule. No 2-hour workouts, just efficient training and simple nutrition."
          />

          <ResultCard
            image="https://images.unsplash.com/photo-1579758629938-03607ccdbaba"
            weeks="20 Weeks"
            name="James K."
            role="Entrepreneur, 38"
            result="-18kg"
            quote="I've gained muscle while losing my gut. My energy levels for my business have skyrocketed. Highly recommend."
          />

        </div>

        {/* CTA Button */}
        <div className="text-center mt-14">
          <Link to="/results" className="border border-orange-500 text-orange-500 px-8 py-3 rounded-xl uppercase tracking-wide font-semibold hover:bg-orange-500 hover:text-white transition duration-300">
            See More Transformations
          </Link>
        </div>

      </div>
    </section>
  );
}


/* Result Card Component */
function ResultCard({ image, weeks, name, role, result, quote }) {
  return (
    <div className="group bg-[#0c1422] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">

      {/* Image */}
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-[280px] object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Weeks Badge */}
        <div className="absolute bottom-4 left-4 bg-orange-500 text-black text-xs font-bold px-3 py-1 rounded">
          {weeks}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">

        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-bold">{name}</h3>
            <p className="text-gray-400 text-sm">{role}</p>
          </div>

          <div className="text-orange-500 font-bold text-lg">
            {result}
            <p className="text-xs text-gray-500">Fat Loss</p>
          </div>
        </div>

        <p className="text-gray-400 text-sm mt-4 leading-relaxed italic">
          "{quote}"
        </p>

      </div>
    </div>
  );
}