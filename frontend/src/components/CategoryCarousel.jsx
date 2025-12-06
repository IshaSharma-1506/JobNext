import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const slides = [
  {
    title: "Find Your Dream Job",
    description: "Explore thousands of job listings tailored for your skills.",
  },
  {
    title: "One Click Apply",
    description: "Apply quickly with your profile and get responses faster.",
  },
  {
    title: "Trusted by Top Companies",
    description: "We connect you with verified employers worldwide.",
  },
];

const JobCarousel = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-[#0b0d0f] text-white py-16 flex flex-col items-center">
      <div className="relative w-full max-w-3xl overflow-hidden px-6">

        {/* Slide Content */}
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-[#0EB570]">
            {slides[current].title}
          </h2>
          <p className="mt-4 text-gray-300 text-lg">
            {slides[current].description}
          </p>
        </motion.div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-8 space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                current === index
                  ? "bg-[#0EB570] scale-110"
                  : "bg-gray-600 hover:bg-gray-500"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobCarousel;
