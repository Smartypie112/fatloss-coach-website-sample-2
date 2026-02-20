import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Booked() {
  return (
    <section className="w-full bg-black text-white px-6 py-24">
      <div className="max-w-5xl mx-auto text-center">

        {/* Top Badge */}
        <div className="inline-flex items-center bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-2 rounded-md text-xs tracking-wide font-semibold mb-8">
          ● BOOKING CONFIRMED
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
          YOU'RE OFFICIALLY{" "}
          <span className="text-orange-500">IN 🎉</span>
        </h1>

        {/* Subheading */}
        <p className="mt-8 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Your call has been successfully booked.
          Please check your email for confirmation details and the meeting link.
        </p>

        {/* Divider */}
        <div className="h-[1px] bg-white/10 w-full my-14"></div>

        {/* Guidance Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">
            What Happens Next?
          </h2>

          <div className="grid md:grid-cols-3 gap-6 text-gray-400 text-sm">

            <div className="bg-zinc-900 border border-white/10 rounded-xl p-6">
              <p className="text-orange-500 font-bold text-lg mb-2">01</p>
              <p>Check your email for confirmation and call details.</p>
            </div>

            <div className="bg-zinc-900 border border-white/10 rounded-xl p-6">
              <p className="text-orange-500 font-bold text-lg mb-2">02</p>
              <p>Be ready 5 minutes before the call starts.</p>
            </div>

            <div className="bg-zinc-900 border border-white/10 rounded-xl p-6">
              <p className="text-orange-500 font-bold text-lg mb-2">03</p>
              <p>Show up focused and ready to transform.</p>
            </div>

          </div>
        </div>

        {/* CTA Buttons */}
        <div className="mt-16 flex flex-col sm:flex-row justify-center gap-4">

          <Link
            to="/analyser"
            className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-8 py-4 rounded-md transition flex items-center justify-center gap-2"
          >
            TAKE FREE BODY TEST
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/results"
            className="border border-gray-700 hover:border-orange-500 hover:text-orange-500 px-8 py-4 rounded-md transition text-center"
          >
            SEE CLIENT RESULTS
          </Link>

        </div>

        {/* Footer Note */}
        <p className="mt-14 text-sm text-gray-500">
          This is the first step toward real, sustainable fat loss.
        </p>

      </div>
    </section>
  );
}