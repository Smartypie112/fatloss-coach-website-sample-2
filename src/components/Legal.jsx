import React from "react";

export default function Legal() {
  return (
    <section className="w-full bg-black text-gray-400 py-24 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-12">
          Legal <span className="text-orange-500">Information</span>
        </h1>

        {/* Privacy Policy */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-4">
            Privacy Policy
          </h2>
          <p className="leading-relaxed mb-4">
            We respect your privacy. Any personal information you provide
            through this website, including name, email, or application data,
            is used strictly for communication and coaching purposes.
          </p>
          <p className="leading-relaxed">
            We do not sell, rent, or share your personal information with
            third parties. Your data is stored securely and used only to
            improve your experience with IRONFORGE.
          </p>
        </div>

        {/* Terms of Service */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-4">
            Terms of Service
          </h2>
          <p className="leading-relaxed mb-4">
            By accessing this website or enrolling in our coaching program,
            you agree to follow our program guidelines and policies.
          </p>
          <p className="leading-relaxed">
            Coaching results vary based on individual effort, consistency,
            and adherence to the provided system. Payments made for coaching
            services are non-refundable unless otherwise stated.
          </p>
        </div>

        {/* Disclaimer */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Disclaimer
          </h2>
          <p className="leading-relaxed mb-4">
            The information provided on this website is for educational
            purposes only and is not intended as medical advice.
          </p>
          <p className="leading-relaxed">
            Always consult with a qualified healthcare professional before
            beginning any fitness or nutrition program. IRONFORGE is not
            responsible for injuries, health conditions, or misuse of the
            information provided.
          </p>
        </div>

      </div>
    </section>
  );
}