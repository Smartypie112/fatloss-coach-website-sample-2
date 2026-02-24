import React from "react";
import { useNavigate } from "react-router-dom";

export default function UpiPayment() {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-black flex flex-col justify-center items-center px-6 text-center">

      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
        Pay To
      </h1>

      {/* Badge */}
      <span className="inline-block mb-6 px-6 py-2 rounded-md bg-orange-500/10 text-orange-500 text-sm font-semibold tracking-wide border border-orange-500/20">
        Pay To Go Ahead
      </span>

      <p className="text-orange-500 font-semibold text-lg mb-1">
        FatFit Coaching
      </p>

      <p className="text-gray-500 mb-8">
        UPI ID: wishwajeet@fam
      </p>

      {/* QR Card */}
      <div className="bg-[#111111] rounded-2xl p-8 w-full max-w-sm border border-gray-800 shadow-2xl">

        <img
          src="/IMG_20260224_102456.jpg"   // Put your QR image in public folder
          alt="UPI QR Code"
          className="w-64 h-64 mx-auto mb-6"
        />

        <p className="text-white font-semibold text-lg">
          Amount: <span className="text-orange-500">₹4,200</span>
        </p>

      </div>

      {/* Confirm Button */}
      <span
        
        className="mt-10 px-10 py-4 rounded-md bg-orange-500 text-black text-lg transition font-semibold"
      >
        Pay to go ahead
      </span>

    </section>
  );
}