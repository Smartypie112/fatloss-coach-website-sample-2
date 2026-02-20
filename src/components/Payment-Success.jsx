import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function PaymentSuccess() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-black py-4">

      {/* Subtle Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-orange-500/10 blur-3xl rounded-full top-[-150px] left-[-150px]" />
      <div className="absolute w-[400px] h-[400px] bg-orange-400/10 blur-3xl rounded-full bottom-[-120px] right-[-120px]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-lg text-center"
      >

        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
          className="flex justify-center mb-6"
        >
          <div className="bg-orange-500 p-4 rounded-full shadow-lg shadow-orange-500/30">
            <CheckCircle size={50} className="text-black" />
          </div>
        </motion.div>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-white">
          Payment Successful
        </h1>

        {/* Subtext */}
        <p className="text-gray-400 text-lg leading-relaxed mb-10">
          Your booking has been confirmed.  
          Get ready to start your transformation 🚀
        </p>

        {/* Receipt Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#111111] border border-gray-800 shadow-2xl rounded-2xl p-8 mb-10"
        >

          <h2 className="text-2xl font-semibold mb-6 tracking-wide text-white">
            Payment Receipt
          </h2>

          <div className="space-y-4 text-gray-400 text-lg">

            <div className="flex justify-between">
              <span>Session Package</span>
              <span className="font-medium text-white">₹4,000</span>
            </div>

            <div className="flex justify-between">
              <span>Service Charges</span>
              <span className="font-medium text-white">₹200</span>
            </div>

            <div className="h-px bg-gray-800 my-4"></div>

            <div className="flex justify-between font-semibold text-xl text-white">
              <span>Total Paid</span>
              <span className="text-orange-500">₹4,200</span>
            </div>

          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-3 text-gray-500 text-lg mb-10"
        >
          <p>✔ Receipt sent to your registered email</p>
          <p>✔ Coach will contact you within 24 hours</p>
        </motion.div>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate("/")}
          className="px-14 py-4 rounded-md bg-orange-500 text-black text-lg font-semibold hover:bg-orange-600 transition-all shadow-lg"
        >
          Back to Home
        </motion.button>

      </motion.div>
    </section>
  );
}