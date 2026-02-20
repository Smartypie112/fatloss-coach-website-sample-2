import React from "react";

export default function Achievements() {
  return (
    <section className="w-full bg-black text-white py-24 px-6 border-t border-gray-900">
      <div className="max-w-6xl mx-auto text-center">

        {/* Top Tag */}
        <div className="inline-block mb-6 px-5 py-2 text-sm font-medium tracking-wide rounded-md bg-orange-500/10 text-orange-400 border border-orange-500/30">
          TOP ACHIEVEMENTS
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight max-w-3xl mx-auto">
          Milestones That Define Our{" "}
          <span className="text-orange-500">Journey</span>
        </h2>

        {/* Subheading */}
        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
          Recognized for delivering real, sustainable fat-loss results
          for busy men across the country.
        </p>

        {/* Achievement Images */}
        <div className="mt-16 grid md:grid-cols-3 gap-10">

          {/* Achievement 1 */}
          <div className="bg-[#111] p-6 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition duration-300">
            <div className="rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&w=800&q=80"
                alt="Fitness Award"
                className="w-full h-80 object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <p className="mt-5 text-white font-semibold">
              National Fitness Excellence Award
            </p>
          </div>

          {/* Achievement 2 */}
          <div className="bg-[#111] p-6 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition duration-300">
            <div className="rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
                alt="Speaking Event"
                className="w-full h-80 object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <p className="mt-5 text-white font-semibold">
              Featured Speaker at Fitness Leadership Summit
            </p>
          </div>

          {/* Achievement 3 */}
          <div className="bg-[#111] p-6 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition duration-300">
            <div className="rounded-xl overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOy1eN4CxgjHzUQAtQRfQKX7fLaZd5MFeiQbPjHpZEDQ&s=10"
                alt="Certification"
                className="w-full h-80 object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <p className="mt-5 text-white font-semibold">
              Certified Advanced Fat Loss Specialist
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}