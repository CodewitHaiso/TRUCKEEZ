import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const trucks = [
  {
    name: "Dry Van",
    info: "Ideal for general freight and safe cargo transport.",
    image: "./fleetimages/dry van.jpg",
  },
  {
    name: "Reefer",
    info: "Temperature-controlled trailers for perishable goods.",
    image: "./fleetimages/reefer.jpg",
  },
  {
    name: "Power Only",
    info: "Haul your own trailers with our power units.",
    image: "./fleetimages/power.jpg",
  },
  {
    name: "Load Out",
    info: "Cost-effective way to move trailers long distances.",
    image: "./fleetimages/load.jpg",
  },
  {
    name: "Flatbed",
    info: "Perfect for heavy or oversized cargo.",
    image: "./fleetimages/flatbed.jpg",
  },
  {
    name: "Step Deck",
    info: "Handles tall freight that can’t fit on a standard flatbed.",
    image: "./fleetimages/stepdeck.jpg",
  },
  {
    name: "Hot Shot",
    info: "Fast and flexible transport for small urgent loads.",
    image: "./fleetimages/hot.jpg",
  },
  {
    name: "Box Truck",
    info: "Efficient urban and regional deliveries.",
    image: "./fleetimages/box.jpg",
  },
  {
    name: "FTL / LTL",
    info: "Full Truckload and Less Than Truckload shipping options.",
    image: "./fleetimages/FTL.jpg",
  },
];

const TruckFleet = () => {
  const containerRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e, index) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoveredIndex(index);
    setTooltipPosition({ x, y });
  };

  return (
    <section className="bg-[#fffffe] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#171717] text-center mb-10">
          Our Truck <span className="text-[orange]">Fleet</span>
        </h2>
        <div
          ref={containerRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 relative"
        >
          {trucks.map((truck, index) => (
            <div
              key={index}
              className="relative cursor-pointer"
              onMouseEnter={(e) => handleMouseMove(e, index)}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={truck.image}
                alt={truck.name}
                className="w-full h-48 object-cover rounded-lg shadow-lg hover:scale-105 transition-all duration-300"
              />
            </div>
          ))}

          <AnimatePresence>
            {hoveredIndex !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: tooltipPosition.x - 100,
                  y: tooltipPosition.y - 120,
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                className="absolute w-52 bg-[#171717] border border-gray-200 shadow-lg px-4 py-3 rounded-lg pointer-events-none z-50"
              >
                <h4 className="text-lg font-semibold text-[orange]">
                  {trucks[hoveredIndex].name}
                </h4>
                <p className="text-sm text-[#fffffe] mt-1">
                  {trucks[hoveredIndex].info}
                </p>
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-3 h-3 bg-white border-r border-b border-gray-200 rotate-45"></div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default TruckFleet;
