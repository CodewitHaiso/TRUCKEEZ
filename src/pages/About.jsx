import React from "react";

const AboutSection = () => {
  return (
    <section className="w-full bg-[#fffffe] py-16 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-10">
      
      {/* Left Side - Images */}
      <div className="flex flex-col md:flex-row gap-6 md:w-1/2 justify-center relative">
        <div className="relative">
          <img
            src="/TRUCKEEZ/Images/person1.png"
            alt="Truckeez Team"
            className="w-64 h-64 object-contain rounded-xl shadow-lg"
          />
          <div className="absolute bottom-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-lg">
            <h3 className="text-xl font-bold">10+</h3>
            <p className="text-sm">Years of Experience</p>
          </div>
        </div>
        <img
          src="/TRUCKEEZ/Images/person2.png"
          alt="Truckeez Services"
          className="w-56 h-56 object-contain rounded-xl shadow-lg self-center"
        />
      </div>

      {/* Right Side - Content */}
      <div className="md:w-1/2 text-center md:text-left">
        <h4 className="text-orange-500 uppercase tracking-wider font-semibold mb-2">
          About Truckeez
        </h4>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#171717]">
          Moving cargo made simple with <span className="text-orange-500">Truckeez</span>
        </h2>
        <p className="text-[#171717] mb-6 text-lg text-justify">
          At Truckeez, we provide fast, reliable, and secure transportation
          services across the country. From heavy cargo to delicate goods,
          we make sure every delivery is handled with precision and care.
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6 text-[#171717]">
          <li className="flex items-center gap-2">✅ On-time Delivery Guarantee</li>
          <li className="flex items-center gap-2">✅ Affordable Pricing Packages</li>
          <li className="flex items-center gap-2">✅ Nationwide Coverage</li>
          <li className="flex items-center gap-2">✅ Experienced & Reliable Team</li>
        </ul>

        <button className="bg-orange-500 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-orange-600 transition">
          Contact Us
        </button>
      </div>
    </section>
  );
};

export default AboutSection;
