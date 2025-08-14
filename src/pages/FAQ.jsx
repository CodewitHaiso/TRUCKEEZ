import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What types of cargo do you transport?",
      answer: "Truckeez handles a wide range of cargo including general freight, household goods, vehicles, and commercial shipments. We offer custom solutions for unique cargo needs."
    },
    {
      question: "Do you offer nationwide delivery?",
      answer: "Yes. We provide transportation services across all major cities and remote areas, ensuring your shipment reaches its destination anywhere in the country."
    },
    {
      question: "How do I track my shipment?",
      answer: "We provide real-time tracking for all shipments. You can track your cargo online using the tracking ID provided or contact our 24/7 support team for updates."
    },
    {
      question: "Are my goods insured during transport?",
      answer: "Absolutely. All shipments are covered under our comprehensive insurance policy to ensure your cargo is safe and protected at every step."
    },
    {
      question: "Do you provide same-day or express delivery?",
      answer: "Yes. We offer express and priority delivery services for urgent shipments. Contact us to arrange same-day or next-day transportation."
    },
    {
      question: "How can I get a price estimate?",
      answer: "You can request a free quote through our website or call our support team with shipment details. We provide transparent and competitive pricing with no hidden fees."
    },
  ];

  return (
    <section className="w-full bg-[#fffffe] py-16 px-6 md:px-16">
      <div className="max-w-4xl mx-auto">
        <h4 className="text-orange-500 uppercase tracking-wide font-semibold text-center">
          FAQs
        </h4>
        <h2 className="text-3xl md:text-4xl font-bold text-[#171717] text-center mb-10">
          Frequently Asked <span className="text-orange-500">Questions</span>
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg bg-white shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-5 py-4 text-left focus:outline-none"
              >
                <span className="text-lg font-medium text-[#171717]">
                  {faq.question}
                </span>
                <FiChevronDown
                  className={`text-orange-500 text-2xl transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeIndex === index && (
                <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
