import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Booking() {
  const { serviceType } = useParams();
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");

  const services = {
    "one-on-one": {
      title: "Private 1:1 Coaching Session",
    },
    "weight-loss-program": {
      title: "12 Week Transformation Program",
    },
    "group-classes": {
      title: "Premium Group Coaching",
    },
  };

  const selectedService = services[serviceType];

  if (!selectedService) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <h1 className="text-2xl font-semibold">Service Not Found</h1>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (phone.length < 10) {
      alert("Enter valid phone number");
      return;
    }

    console.log("Phone:", phone);

    navigate(`/payment/${serviceType}`);
  };

  return (
    <section className="min-h-screen bg-black flex items-center px-6">
      <div className="max-w-md mx-auto w-full bg-[#111111] rounded-2xl p-10 shadow-2xl border border-gray-800">

        <h1 className="text-3xl font-extrabold mb-3 text-center text-white">
          Enter Phone Number
        </h1>

        <p className="text-center text-gray-400 mb-8">
          To purchase{" "}
          <span className="text-orange-500 font-semibold">
            {selectedService.title}
          </span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          <input
            type="tel"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-black border border-gray-700 px-5 py-4 rounded-md focus:outline-none focus:border-orange-500 text-white"
            required
          />

          <button
            type="submit"
            className="w-full bg-orange-500 text-black py-4 rounded-md text-lg hover:bg-orange-600 transition font-semibold"
          >
            Continue to Payment
          </button>

        </form>

      </div>
    </section>
  );
}