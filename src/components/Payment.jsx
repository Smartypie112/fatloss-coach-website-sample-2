import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Payment() {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-black flex flex-col justify-center items-center px-6 text-center">

      {/* Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight mt-10 text-white">
        Review Your Bill
      </h1>

      {/* Intro Text */}
      <p className="text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed mb-10">
        Please review your booking charges carefully. Once confirmed,
        click the{" "}
        <span className="text-orange-500 font-semibold">
          Pay Now
        </span>{" "}
        button below to secure your spot.
      </p>

      {/* Secure Badge */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-12">
        <ShieldCheck size={18} className="text-orange-500" />
        100% Secure Payment • Encrypted Checkout
      </div>

      {/* Bill Card */}
      <div className="bg-[#111111] rounded-2xl p-8 w-full max-w-md mb-12 border border-gray-800 shadow-2xl">

        <h2 className="text-2xl font-semibold mb-6 text-white">
          Billing Summary
        </h2>

        <div className="space-y-4 text-gray-400 text-lg">

          <div className="flex justify-between">
            <span>Session Package</span>
            <span>₹4,000</span>
          </div>

          <div className="flex justify-between">
            <span>Service Charges</span>
            <span>₹200</span>
          </div>

          <div className="w-full h-px bg-gray-800 my-3"></div>

          <div className="flex justify-between font-semibold text-xl text-white">
            <span>Total Amount</span>
            <span className="text-orange-500">₹4,200</span>
          </div>

        </div>
      </div>

      {/* Pay Button */}
      <button
        onClick={() => {
          console.log("Trigger Payment Gateway");
          alert("As it's a sample, payment won't work.");
          navigate("/payment-success");
        }}
        className="px-12 py-4 rounded-md bg-orange-500 text-black text-lg hover:bg-orange-600 transition font-semibold flex items-center gap-2"
      >
        Pay Now
        <ArrowRight size={18} />
      </button>

    </section>
  );
}