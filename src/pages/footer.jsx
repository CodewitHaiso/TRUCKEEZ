import React from "react";
import { CgFacebook } from "react-icons/cg";
import { BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className="bg-[#171717] text-[#fffffe] py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        
        {/* Left - Logo & Intro */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <img src="./logo/logo.png" alt="Truckeez Logo" className="w-35 mb-4" />
          <p className="text-sm opacity-80 max-w-[250px] text-justify ml-10">
            Truckeez Transport provides reliable and efficient logistics solutions across the country. 
            Your cargo, our commitment.
          </p>
        </div>

        {/* Center - Social Media */}
        <div className="flex flex-col items-center">
          <h3 className="text-3xl font-semibold mb-3 mt-10">Social Media</h3>
          <div className="flex gap-4 mt-14">
            {[CgFacebook, BsTwitter, BsInstagram, BsLinkedin].map((Icon, idx) => (
              <a
                key={idx}
                className="p-2 bg-orange-500 rounded-full text-white hover:bg-white hover:text-orange-500 transition"
                href="#"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Right - Address & Rights */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right">
          <p className="mb-2 mt-10 text-lg">6 City, State, ZIP - Richmond, KY 40475</p>
          <p className="text-sm opacity-50 mt-16">© 2025 Truckeez Transport. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
