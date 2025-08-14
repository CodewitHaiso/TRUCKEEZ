import React from "react";
import { FaTruck, FaFileInvoice, FaRegFileAlt, FaCogs, FaChartLine } from "react-icons/fa";
import { MdPolicy } from "react-icons/md";
import { GiRoad } from "react-icons/gi";

const ServicesSection = () => {
  const services = [
    {
      title: "Dispatching",
      description: "Professional dispatch services to keep your fleet moving efficiently.",
      icon: <FaTruck className="text-3xl text-orange-500" />
    },
    {
      title: "Carrier Setup",
      description: "Complete carrier setup assistance to get you on the road quickly and smoothly.",
      icon: <FaRegFileAlt className="text-3xl text-orange-500" />
    },
    {
      title: "Invoicing",
      description: "Accurate and fast invoicing solutions to keep your payments on time.",
      icon: <FaFileInvoice className="text-3xl text-orange-500" />
    },
    {
      title: "Factoring",
      description: "Reliable factoring services to help manage your cash flow with ease.",
      icon: <FaChartLine className="text-3xl text-orange-500" />
    },
    {
      title: "ELD",
      description: "Electronic Logging Device management for compliance and tracking.",
      icon: <FaCogs className="text-3xl text-orange-500" />
    },
    {
      title: "DOT Compliance",
      description: "Ensure your business stays fully compliant with DOT regulations.",
      icon: <MdPolicy className="text-3xl text-orange-500" />
    },
    {
      title: "IFTA Reporting",
      description: "Accurate IFTA tax reporting and management for hassle-free audits.",
      icon: <GiRoad className="text-3xl text-orange-500" />
    }
  ];

  return (
    <section className="w-full bg-[#fffffe] text-[#171717] py-16 px-6 md:px-16">
      <div className="text-center mb-12">
        <h4 className="text-orange-500 uppercase tracking-wider font-semibold">Our Services</h4>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">
          Professional Trucking & <span className="text-orange-500">Logistics Solutions</span>
        </h2>
      </div>

      {/* Service Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white border border-gray-500 p-6 rounded-xl flex flex-col items-start 
             hover:-translate-y-2 hover:shadow-2xl transition-transform duration-300"
>

            <div className="mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
