import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Who is this program for?",
    answer:
      "This program is designed for busy professionals who want maximum results with minimal wasted time. If you value efficiency and structure, this is for you.",
  },
  {
    question: "How much time do I need?",
    answer:
      "Most clients train 3–4 times per week for 45–60 minutes. The focus is on high-impact sessions, not endless hours in the gym.",
  },
  {
    question: "Do I need gym access?",
    answer:
      "Not necessarily. Programs can be customized for home workouts or gym training depending on your situation.",
  },
  {
    question: "What if I've failed before?",
    answer:
      "Most of our clients have tried before. The difference is structured guidance, accountability, and a proven system that eliminates guesswork.",
  },
];

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-black text-white py-10 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 tracking-wide">
          Frequently Asked Questions
        </h2>

        {/* FAQ List */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden"
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="text-lg font-medium">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`w-5 h-5 text-orange-500 transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Answer */}
              <div
                className={`px-6 overflow-hidden transition-all duration-300 ${
                  activeIndex === index
                    ? "max-h-40 pb-6 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}