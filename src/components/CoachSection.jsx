import React from "react";
import { CheckCircle } from "lucide-react";

export default function CoachSection() {
  return (
    <section className="w-full bg-black text-white py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Top Label */}
        <p className="text-orange-500 uppercase tracking-widest text-sm mb-4">
          The Expert
        </p>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          Meet Your <span className="text-orange-500">Coach</span>
        </h2>

        {/* Description */}
        <div className="space-y-6 text-gray-400 max-w-3xl leading-relaxed text-lg">
          <p>
            I'm not just another influencer with good genetics. I'm a certified
            strength coach who has spent the last decade helping over 300 busy
            professionals reclaim their health and confidence.
          </p>

          <p>
            I understand the demands of a high-pressure career. My philosophy
            is built on efficiency—maximum results with minimum wasted time. We
            focus on the 20% of actions that drive 80% of the results.
          </p>

          <p>
            If you're ready to stop guessing and start executing a plan that
            actually works, I'm ready to guide you.
          </p>
        </div>

        {/* Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <div className="flex items-center gap-3">
            <CheckCircle className="text-orange-500 w-5 h-5" />
            <span>Certified Strength Coach</span>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle className="text-orange-500 w-5 h-5" />
            <span>10+ Years Experience</span>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle className="text-orange-500 w-5 h-5" />
            <span>300+ Transformations</span>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle className="text-orange-500 w-5 h-5" />
            <span>Precision Nutrition Certified</span>
          </div>
        </div>

{/* Image Section */}
<div className="mt-16 relative rounded-2xl overflow-hidden">
  <img
    src="https://www.mensjournal.com/.image/ar_4:3,c_fill,cs_srgb,fl_progressive,q_auto:good,w_1200/MTk2MTM2MjAxMzM1OTQwMjQx/bestworkoutclassesmen-main.jpg"
    alt="Coach"
    className="w-full h-[500px] object-cover grayscale"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

  {/* Solid Name Card */}
  <div className="absolute bottom-0 left-0 w-full bg-transparent p-8">
    <h3 className="text-2xl font-bold text-white">Alex Iron</h3>
    <p className="text-orange-500 text-sm uppercase tracking-wide">
      Head Coach & Founder
    </p>
  </div>
</div>
      </div>
    </section>
  );
}