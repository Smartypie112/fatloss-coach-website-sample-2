import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function GroupClasses() {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-black text-white py-24 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto text-center">

        {/* Top Tag */}
        <div className="inline-flex items-center bg-orange-500/10 border border-orange-500/30 text-orange-400 px-5 py-2 rounded-md text-xs tracking-wide font-semibold mb-8">
          GROUP FAT LOSS PROGRAM
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight max-w-3xl mx-auto">
          Transform Together in a{" "}
          <span className="text-orange-500">
            Results-Driven Community
          </span>
        </h2>

        {/* Subheading */}
        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Stay motivated, accountable, and consistent inside a structured
          group program designed to deliver real fat-loss results —
          without extreme dieting or burnout.
        </p>

        {/* ============================= */}
        {/* TRANSFORMATION IMAGES */}
        {/* ============================= */}

<div className="mt-20">
  <h3 className="text-3xl font-bold mb-14">
    Real Client Transformations
  </h3>

  <div className="grid md:grid-cols-3 gap-8">

    {/* Card 1 */}
    <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition duration-300">
      <div className="rounded-xl overflow-hidden">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuJ4YKjlYv771U3ZjWq6s88CnAdU8Xo9m3mDnU_HdO9A&s=10"
          alt="Transformation 1"
          className="w-full h-80 object-cover"
        />
      </div>
      <p className="mt-5 text-gray-300 font-semibold">
        <span className="text-orange-500">-12 KG</span> in 16 Weeks
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition duration-300">
      <div className="rounded-xl overflow-hidden">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiW8c8smFPMfYVZlKXyjFgMV4qMuzTJ2wox-1UUHrQFg&s=10"
          alt="Transformation 2"
          className="w-full h-80 object-cover"
        />
      </div>
      <p className="mt-5 text-gray-300 font-semibold">
        <span className="text-orange-500">-9 KG</span> in 12 Weeks
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition duration-300">
      <div className="rounded-xl overflow-hidden">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqZY7_xrYtpEgW3lQPtH45Hi6f3S43XipKs7nBiHt1NQ&s=10"
          alt="Transformation 3"
          className="w-full h-80 object-cover"
        />
      </div>
      <p className="mt-5 text-gray-300 font-semibold">
        <span className="text-orange-500">-15 KG</span> in 20 Weeks
      </p>
    </div>

  </div>
</div>

        {/* FEATURES */}
        <div className="mt-24 grid md:grid-cols-3 gap-8 text-left">

          <div className="p-8 rounded-2xl bg-[#111111] border border-gray-800 hover:border-orange-500/40 transition">
            <h3 className="text-xl font-semibold mb-3">
              Live Weekly Coaching
            </h3>
            <p className="text-gray-400">
              Join interactive sessions where we train, learn, and optimize
              your fat-loss strategy in real time.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#111111] border border-gray-800 hover:border-orange-500/40 transition">
            <h3 className="text-xl font-semibold mb-3">
              Structured Fat Loss System
            </h3>
            <p className="text-gray-400">
              Follow a proven step-by-step roadmap designed for busy people
              who want long-term sustainable results.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#111111] border border-gray-800 hover:border-orange-500/40 transition">
            <h3 className="text-xl font-semibold mb-3">
              Community Accountability
            </h3>
            <p className="text-gray-400">
              Daily check-ins, progress tracking, and group motivation
              to help you stay consistent until you reach your goal.
            </p>
          </div>

        </div>

        {/* CTA */}
        <div className="mt-16">
          <button
            onClick={() => navigate("/booking/group-classes")}
            className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-10 py-4 rounded-md transition flex items-center gap-2 mx-auto"
          >
            JOIN THE NEXT GROUP BATCH
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}