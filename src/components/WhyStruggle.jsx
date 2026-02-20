import React from "react";
import { Dumbbell, Utensils, CalendarX, Pizza, Briefcase, BatteryLow } from "lucide-react";

export default function WhyStruggle() {
  return (
    <section className="w-full bg-[#090f1a] py-16 px-6 text-white">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            WHY MOST MEN{" "}
            <span className="text-orange-500">STRUGGLE</span>{" "}
            TO LOSE WEIGHT
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            It's not about motivation or willpower — it's about a lack of
            structure and a plan built for your lifestyle.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {/* Card 1 */}
          <Card
            icon={<Dumbbell size={22} />}
            title="Random Workouts"
            text="Doing random exercises without progression leads to random results. You need a structured plan designed for hypertrophy and fat loss."
          />

          {/* Card 2 */}
          <Card
            icon={<Utensils size={22} />}
            title="Extreme Dieting"
            text="Cutting calories too low kills your metabolism and testosterone. We focus on sustainable nutrition that fuels performance."
          />

          {/* Card 3 */}
          <Card
            icon={<CalendarX size={22} />}
            title="No Accountability"
            text="It's easy to skip the gym when no one is watching. Our system ensures you show up and do the work every week."
          />

          {/* Card 4 */}
          <Card
            icon={<Pizza size={22} />}
            title="Weekend Cheat Cycles"
            text="Strict weekdays followed by binge weekends destroy progress. We teach you how to enjoy social events without ruining your physique."
          />

          {/* Card 5 */}
          <Card
            icon={<Briefcase size={22} />}
            title="Busy Schedule"
            text="You don’t have 2 hours a day. Our workouts are efficient and designed to fit into a busy professional’s calendar."
          />

          {/* Card 6 */}
          <Card
            icon={<BatteryLow size={22} />}
            title="Low Energy"
            text="Poor nutrition and sleep habits drain your energy. We optimize your lifestyle to boost testosterone and daily drive."
          />

        </div>
      </div>
    </section>
  );
}


/* Reusable Card Component */
function Card({ icon, title, text }) {
  return (
    <div className="group bg-black p-6 rounded-2xl border border-white/5 hover:border-orange-500/40 transition duration-300">
      
      <div className="w-10 h-10 flex items-center justify-center rounded-lg 
                      bg-orange-500/20 text-orange-500 mb-4 
                      transition duration-300
                      group-hover:bg-orange-500 
                      group-hover:text-white">
        {icon}
      </div>

      <h3 className="text-lg font-bold mb-2 uppercase tracking-wide">
        {title}
      </h3>

      <p className="text-gray-400 text-sm leading-relaxed">
        {text}
      </p>
    </div>
  );
}