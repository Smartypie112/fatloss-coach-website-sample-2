import React from "react";

export default function FAQS() {
  return (
    <section className="w-full bg-black text-gray-400 py-24 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Before You <span className="text-orange-500">Apply</span>
        </h1>

        <p className="mb-16 text-lg">
          Straight answers to the most common questions about our fat-loss
          coaching program.
        </p>

        {/* FAQ List */}
        <div className="space-y-12">

          {/* 1 */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              1. How much weight can I realistically lose?
            </h2>
            <p>
              Most clients lose between 8–15kg within 12 weeks depending on
              starting point, consistency, and adherence to the plan.
            </p>
          </div>

          {/* 2 */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              2. Do I need to go to the gym every day?
            </h2>
            <p>
              No. Our system is designed for busy men. You’ll train 3–4 times
              per week with structured, efficient workouts.
            </p>
          </div>

          {/* 3 */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              3. Do I have to follow a strict diet?
            </h2>
            <p>
              No extreme dieting. We create a sustainable nutrition strategy
              that fits your lifestyle and preferences.
            </p>
          </div>

          {/* 4 */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              4. Is this program suitable for beginners?
            </h2>
            <p>
              Yes. Whether you're just starting or restarting after years,
              the program adapts to your experience level.
            </p>
          </div>

          {/* 5 */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              5. What makes this different from YouTube workouts?
            </h2>
            <p>
              YouTube gives information. We give structure, accountability,
              personalization, and weekly guidance tailored specifically to you.
            </p>
          </div>

          {/* 6 */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              6. How does accountability work?
            </h2>
            <p>
              Weekly check-ins, progress tracking, habit review, and direct
              communication ensure you stay consistent and on track.
            </p>
          </div>

          {/* 7 */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              7. What if I have a busy work schedule?
            </h2>
            <p>
              This program is specifically designed for working professionals.
              Your plan is built around your schedule.
            </p>
          </div>

          {/* 8 */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              8. Do you offer refunds?
            </h2>
            <p>
              Due to the personalized nature of coaching, payments are
              non-refundable once the program begins.
            </p>
          </div>

          {/* 9 */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              9. How long is the program?
            </h2>
            <p>
              The core transformation program runs for 12 weeks, which is
              enough time to build sustainable habits and visible results.
            </p>
          </div>

          {/* 10 */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              10. Who is this program NOT for?
            </h2>
            <p>
              This is not for men looking for shortcuts, extreme crash diets,
              or overnight transformations. It’s for committed individuals
              ready to follow a proven system.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}