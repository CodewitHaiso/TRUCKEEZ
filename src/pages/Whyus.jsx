import React from "react";
import { FaTruckMoving, FaHandsHelping, FaHeadset } from "react-icons/fa";

const WhyUs = () => {
  return (
    <section className="w-full bg-[#fffffe] py-16 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-12">
      
      {/* Left Content */}
      <div className="md:w-1/2 text-center md:text-left">
        <h4 className="text-orange-500 uppercase tracking-wide font-semibold mb-2">
          Why Choose Truckeez
        </h4>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#171717]">
          Reliable Transport <span className="text-orange-500">You Can Trust</span>
        </h2>
        <p className="text-[#171717] mb-6 text-lg leading-relaxed text-justify">
          With years of experience in logistics and cargo delivery, Truckeez ensures 
          your goods reach their destination safely, on time, and with full transparency.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="flex items-center gap-3">
            <FaTruckMoving className="text-orange-500 text-2xl" />
            <div>
              <h3 className="font-semibold text-lg text-[#171717]">On-Time Delivery</h3>
              <p className="text-gray-600 text-sm">Fast & reliable shipments nationwide</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <FaHandsHelping className="text-orange-500 text-2xl" />
            <div>
              <h3 className="font-semibold text-lg text-[#171717]">Professional Service</h3>
              <p className="text-gray-600 text-sm">Experienced & trusted logistics team</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <FaHeadset className="text-orange-500 text-2xl" />
            <div>
              <h3 className="font-semibold text-lg text-[#171717]">24/7 Support</h3>
              <p className="text-gray-600 text-sm">Always here to assist with your needs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side Image */}
      <div className="md:w-1/2 flex justify-center">
        <img
          src="/TRUCKEEZ/Images/truck5.png"
          alt="Truckeez Team"
          className="w-[400px] md:w-[500px] rounded-xl object-contain"
        />
      </div>
    </section>
  );
};

export default WhyUs;
