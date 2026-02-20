import React from "react";

export default function BigImage() {
  return (
    <section className="w-full bg-black py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">

        {/* Image Wrapper */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">

          {/* Background Image */}
          <img
            src="https://media.product.which.co.uk/prod/images/ar_2to1_900x450/354c7642e544-gyms-lead.webp"
            alt="Gym Transformation"
            className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover"
          />

          {/* Overlay Box */}
          <div className="
            absolute 
            bottom-4 left-4 
            sm:bottom-6 sm:left-6 
            md:bottom-8 md:left-8 
            bg-black/80 backdrop-blur-md 
            rounded-xl sm:rounded-2xl 
            p-4 sm:p-6 
            w-[85%] sm:w-[320px] 
            shadow-xl border border-white/10
          ">

            <p className="text-gray-400 text-xs sm:text-sm tracking-wide uppercase">
              Average Result
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1 sm:mt-2">
              -12.5 kg
            </h2>

            {/* Timeline Bar */}
            <div className="mt-3 sm:mt-4">
              <div className="h-[3px] bg-gray-700 rounded-full relative">

                {/* Progress Line */}
                <div className="absolute left-0 top-0 h-[3px] w-[85%] bg-orange-500 rounded-full"></div>

                {/* Dot */}
                <div className="absolute right-[15%] -top-[4px] w-3 h-3 bg-orange-500 rounded-full"></div>

              </div>

              <p className="text-[10px] sm:text-xs text-gray-500 mt-2 text-right">
                12 Week Timeline
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}