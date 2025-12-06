import { motion } from "framer-motion";

const MiddleSection = () => {
  return (
    <div className="relative w-full bg-white py-24 overflow-hidden">

      {/* BACKGROUND GREEN BUBBLES */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-40 h-40 bg-[#0EB570]/20 rounded-full blur-3xl top-10 left-20 animate-pulse"></div>
        <div className="absolute w-56 h-56 bg-[#0EB570]/10 rounded-full blur-3xl top-1/2 right-10 animate-pulse"></div>
        <div className="absolute w-24 h-24 bg-[#0EB570]/30 rounded-full blur-2xl bottom-10 left-1/2 animate-pulse"></div>
      </div>

      {/* MAIN CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto text-center px-6"
      >
        <h2 className="text-4xl md:text-6xl font-extrabold text-[#0b0d0f] leading-tight">
          Find your next job  
          <span className="text-[#0EB570]"> with confidence</span>
        </h2>

        <div className="mt-4 flex justify-center">
          <div className="w-24 h-1 bg-[#0EB570] rounded-full"></div>
        </div>

        <p className="mt-6 text-gray-600 text-lg md:text-xl">
          We help you explore opportunities that match your skills, goals, and future.
        </p>
      </motion.div>
    </div>
  );
};

export default MiddleSection;