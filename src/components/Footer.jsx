import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Youtube, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 pt-20 pb-10 px-6 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-orange-500 rounded-md flex items-center justify-center font-bold text-black">
              H
            </div>
            <h3 className="text-xl font-bold text-white tracking-wide">
              IRON<span className="text-orange-500">FORGE</span>
            </h3>
          </div>

          <p className="text-sm leading-relaxed mb-6">
            Premium online coaching for men who want to build a powerful
            physique and elite mindset.
          </p>

<div className="flex gap-4">

  <a
    href="https://www.instagram.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-orange-500 transition"
  >
    <Instagram className="w-5 h-5 cursor-pointer" />
  </a>

  <a
    href="https://www.youtube.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-orange-500 transition"
  >
    <Youtube className="w-5 h-5 cursor-pointer" />
  </a>

  <a
    href="https://twitter.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-orange-500 transition"
  >
    <Twitter className="w-5 h-5 cursor-pointer" />
  </a>

</div>
        </div>

        {/* Navigation (Matches Navbar) */}
        <div>
          <h4 className="text-white font-semibold mb-6 uppercase tracking-wide">
            Navigation
          </h4>
          <ul className="space-y-3 text-sm">

            <li>
              <Link to="/" className="hover:text-orange-500 transition">
                HOME
              </Link>
            </li>

            <li>
              <Link to="/faqs" className="hover:text-orange-500 transition">
                QUESTIONS
              </Link>
            </li>

            <li>
              <Link to="/apply" className="hover:text-orange-500 transition">
                OUR PROGRAMS
              </Link>
            </li>

            <li>
              <Link to="/results" className="hover:text-orange-500 transition">
                RESULTS
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-orange-500 transition">
                COACH
              </Link>
            </li>

          </ul>
        </div>

 {/* Legal */}
<div>
  <h4 className="text-white font-semibold mb-6 uppercase tracking-wide">
    Legal
  </h4>

  <ul className="space-y-3 text-sm">
    <li>
      <Link
        to="/legal"
        className="hover:text-orange-500 transition"
      >
        Privacy Policy
      </Link>
    </li>

    <li>
      <Link
        to="/legal"
        className="hover:text-orange-500 transition"
      >
        Terms of Service
      </Link>
    </li>

    <li>
      <Link
        to="/legal"
        className="hover:text-orange-500 transition"
      >
        Disclaimer
      </Link>
    </li>
  </ul>
</div>

        {/* CTA Column (Instead of Newsletter – better for coaching funnel) */}
        <div>
          <h4 className="text-white font-semibold mb-6 uppercase tracking-wide">
            Start Your Transformation
          </h4>

          <p className="text-sm mb-6">
            Apply now and secure your spot for the next intake.
          </p>

          <Link
            to="/apply"
            className="block bg-orange-500 hover:bg-orange-600 text-black font-semibold py-3 rounded-md text-center transition"
          >
            APPLY NOW
          </Link>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="mt-16 border-t border-zinc-800 pt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} IRONFORGE. All rights reserved.
      </div>
    </footer>
  );
}