import React, { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const CarouselComponent2 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
      { 
        id: 1, 
        title: "Fast & Reliable Transport Solutions", 
        description: "Whether it's a single package or a full truckload, we ensure your cargo reaches its destination quickly and safely. Our team specializes in timely deliveries without compromising on care.", 
        imgSrc: "./Images/truck1.png" 
      },
      { 
        id: 2, 
        title: "Stress-Free House & Office Moving", 
        description: "From packing to unloading, we handle every step of your move with precision. Our experts make relocating your home or office smooth, secure, and hassle-free so you can focus on what matters.", 
        imgSrc: "./Images/truck2.png" 
      },
      { 
        id: 3, 
        title: "Nationwide Delivery With Full Coverage", 
        description: "No matter where your shipment needs to go, we’ve got you covered. Our network spans across the country, offering reliable transportation to urban centers and remote areas alike.", 
        imgSrc: "./Images/truck3.png" 
      },
      { 
        id: 4, 
        title: "Secure Car & Vehicle Transport", 
        description: "Your vehicle deserves special care. We provide safe and professional transport for cars, bikes, and other vehicles, ensuring they arrive at their destination in perfect condition every time.", 
        imgSrc: "./Images/truck4.png" 
      },
    ];

  useEffect(() => {
    const autoSlide = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(autoSlide);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative w-full h-[550px] overflow-hidden top-16">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full flex-shrink-0 h-[550px] flex flex-col md:flex-row items-center justify-between bg-gray-900 text-white px-6 md:px-16">
            {/* Text Section */}
            <div className="md:w-1/2 flex flex-col justify-center text-center md:text-left">
              <h2 className="text-3xl mt-5 md:text-4xl font-bold mb-4">{slide.title}</h2>
              <p className="text-lg md:text-xl">{slide.description}</p>
            </div>

            {/* Image Section */}
            <div className="md:w-1/2 flex justify-center">
              <img
                src={slide.imgSrc}
                alt={slide.title}
                className="w-full h-full object-contain max-h-[500px]"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <FiChevronLeft
        className="absolute left-5 top-1/2 transform -translate-y-1/2 text-white text-3xl cursor-pointer bg-black/40 rounded-full p-1"
        onClick={prevSlide}
      />
      <FiChevronRight
        className="absolute right-5 top-1/2 transform -translate-y-1/2 text-white text-3xl cursor-pointer bg-black/40 rounded-full p-1"
        onClick={nextSlide}
      />
    </div>
  );
};

export default CarouselComponent2;
