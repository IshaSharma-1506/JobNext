import { motion } from "framer-motion";
import HeroImage from "./images/HeroImage.png";
import { SearchIcon } from "lucide-react";
const HeroSection = () => {
  return (
    <div className="min-h-screen bg-[#0b0d0f] text-white flex items-center px-10 md:px-20">
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto">
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Find Your <span className="text-[#0EB570]">Next Job</span>
          </h1>

          <p className="mt-5 text-gray-300 text-lg">
            Discover thousands of career opportunities tailored just for you.
            Search, apply, and get hired faster than ever.
          </p>

          <div className="mt-10 w-full max-w-md mx-auto md:mx-0 flex items-center shadow-lg rounded-full overflow-hidden bg-white h-10">
            <input
              type="text"
              placeholder="Find your dream jobs"
              className="flex-1 px-5 py-3 text-gray-700 placeholder-gray-400 focus:outline-none"
            />
            <button className="bg-[#0EB570] hover:bg-[#0CB063] px-6 py-4 flex items-center justify-center transition">
              <SearchIcon className="h-5 w-5 text-white" />
            </button>
          </div>

          <div className="mt-12 flex gap-4">
            <button className="bg-[#0EB570] hover:bg-[#0cb063] px-6 py-3 rounded-lg font-semibold text-black transition">
              Get Started
            </button>
            <button className="border border-[#0EB570] px-6 py-3 rounded-lg font-semibold hover:bg-[#0EB570] hover:text-black transition">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.img
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          src={HeroImage}
          alt="Hero Illustration"
          className="w-full max-w-lg mt-10 md:mt-0 rounded-3xl"
        />
      </div>
    </div>
  );
};

export default HeroSection;
