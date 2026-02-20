import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Form() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    navigate("/booked");
  };

  return (
    <section className="w-full bg-black text-white px-6 py-20">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            BOOK YOUR <span className="text-orange-500">FREE CONSULT</span>
          </h2>
          <p className="mt-6 text-gray-400 max-w-xl mx-auto">
            Fill in your details below and get a personalized fat-loss strategy
            call. No spam. Just clarity.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-10 shadow-xl">

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Name */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full bg-black border border-zinc-700 focus:border-orange-500 outline-none px-4 py-4 rounded-md transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full bg-black border border-zinc-700 focus:border-orange-500 outline-none px-4 py-4 rounded-md transition"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                pattern="[0-9]{10}"
                className="w-full bg-black border border-zinc-700 focus:border-orange-500 outline-none px-4 py-4 rounded-md transition"
              />
            </div>

            {/* CTA */}
            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-black font-semibold py-4 rounded-md transition flex items-center justify-center gap-2"
            >
              BOOK FREE CALL
              <ArrowRight size={18} />
            </button>

            <p className="text-xs text-gray-500 text-center pt-2">
              100% confidential. We respect your privacy.
            </p>

          </form>
        </div>

      </div>
    </section>
  );
}