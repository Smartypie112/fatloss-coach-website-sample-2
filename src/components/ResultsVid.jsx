import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ResultsVid() {
  return (
    <section className="w-full bg-black text-white px-6 py-24">
      <div className="max-w-7xl mx-auto text-center">

        {/* Top Badge */}
        <div className="inline-flex items-center bg-orange-500/10 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-md text-xs tracking-wide font-semibold mb-8">
          REAL CLIENT RESULTS
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight max-w-4xl mx-auto">
          WATCH REAL <span className="text-orange-500">TRANSFORMATIONS</span>
        </h2>

        {/* Subheading */}
        <p className="mt-8 text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Real men. Real progress. No fake testimonials.
          Just disciplined execution and proven systems.
        </p>

        {/* Video Grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">

          {/* Video 1 */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 hover:border-orange-500/40 transition duration-300">
            <div className="rounded-xl overflow-hidden">
              <video className="w-full h-80 object-cover" controls>
                <source src="/videos/result1.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="mt-5 text-white font-semibold">
              <span className="text-orange-500">-10 KG</span> in 12 Weeks
            </p>
          </div>

          {/* Video 2 */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 hover:border-orange-500/40 transition duration-300">
            <div className="rounded-xl overflow-hidden">
              <video className="w-full h-80 object-cover" controls>
                <source src="/videos/result2.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="mt-5 text-white font-semibold">
              <span className="text-orange-500">-8 KG</span> in 10 Weeks
            </p>
          </div>

          {/* Video 3 */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 hover:border-orange-500/40 transition duration-300">
            <div className="rounded-xl overflow-hidden">
              <video className="w-full h-80 object-cover" controls>
                <source src="/videos/result3.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="mt-5 text-white font-semibold">
              <span className="text-orange-500">-12 KG</span> in 14 Weeks
            </p>
          </div>

        </div>

        {/* CTA Section */}
        <div className="mt-20 flex flex-col sm:flex-row gap-4 justify-center">

          <Link
            to="/apply"
            className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-10 py-4 rounded-md transition flex items-center justify-center gap-2"
          >
            APPLY NOW
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/analyser"
            className="border border-gray-700 hover:border-orange-500 hover:text-orange-500 px-10 py-4 rounded-md transition text-center"
          >
            TAKE FREE TEST
          </Link>

        </div>

      </div>
    </section>
  );
}