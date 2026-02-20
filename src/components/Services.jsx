import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <section className="w-full bg-black text-white px-6 py-24">
      <div className="max-w-7xl mx-auto text-center">

        {/* Top Badge */}
        <div className="inline-flex items-center bg-orange-500/10 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-md text-xs tracking-wide font-semibold mb-8">
          BOOK A FREE STRATEGY CALL
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight max-w-4xl mx-auto">
          CHOOSE YOUR <span className="text-orange-500">PROGRAM</span>
        </h2>

        {/* Subheading */}
        <p className="mt-8 text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Select the transformation path that matches your commitment,
          discipline, and goals.
        </p>

        {/* Program Grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">

          {/* 1:1 Coaching */}
          <Link to="/services/one-on-one">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-orange-500/40 hover:-translate-y-2 transition duration-300 cursor-pointer">
              <div className="rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=800&q=80"
                  alt="1:1 Coaching"
                  className="w-full h-72 object-cover"
                />
              </div>

              <h3 className="mt-6 text-xl font-semibold">
                1:1 COACHING
              </h3>

              <p className="mt-3 text-gray-400 text-sm leading-relaxed">
                Fully personalized coaching built around your
                body, lifestyle, and schedule.
              </p>

              <div className="mt-6 flex items-center justify-center gap-2 text-orange-500 font-semibold">
                APPLY NOW
                <ArrowRight size={16} />
              </div>
            </div>
          </Link>

          {/* Group Coaching */}
          <Link to="/services/group-classes">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-orange-500/40 hover:-translate-y-2 transition duration-300 cursor-pointer">
              <div className="rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80"
                  alt="Group Coaching"
                  className="w-full h-72 object-cover"
                />
              </div>

              <h3 className="mt-6 text-xl font-semibold">
                GROUP COACHING
              </h3>

              <p className="mt-3 text-gray-400 text-sm leading-relaxed">
                Transform alongside other driven men
                with structured accountability.
              </p>

              <div className="mt-6 flex items-center justify-center gap-2 text-orange-500 font-semibold">
                JOIN GROUP
                <ArrowRight size={16} />
              </div>
            </div>
          </Link>

          {/* 12 Week Program */}
          <Link to="/services/weight-loss-program">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-orange-500/40 hover:-translate-y-2 transition duration-300 cursor-pointer">
              <div className="rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80"
                  alt="12 Week Transformation"
                  className="w-full h-72 object-cover"
                />
              </div>

              <h3 className="mt-6 text-xl font-semibold">
                12-WEEK TRANSFORMATION
              </h3>

              <p className="mt-3 text-gray-400 text-sm leading-relaxed">
                A proven 12-week roadmap to sustainable fat loss,
                strength, and confidence.
              </p>

              <div className="mt-6 flex items-center justify-center gap-2 text-orange-500 font-semibold">
                START PROGRAM
                <ArrowRight size={16} />
              </div>
            </div>
          </Link>

        </div>

        {/* Bottom CTA */}
        <div className="mt-20">
          <Link
            to="/form"
            className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-10 py-4 rounded-md transition inline-flex items-center gap-2"
          >
            APPLY FOR FREE STRATEGY CALL
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}