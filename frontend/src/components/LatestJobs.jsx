import React from "react";
import LatestJobCards from "./LatestJobCards";
import { motion } from "framer-motion";

const LatestJobs = () => {
  const randomJobs = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="max-w-7xl mx-auto mt-20 px-4">
      {/* Title */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">
          <span className="text-[#0EB570]">Latest & Top</span>{" "}
          <span className="text-gray-800">Job Openings</span>
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto mt-2">
          Discover top opportunities and apply to your dream job.
        </p>
      </div>

      {/* Card Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-10">
        {randomJobs.slice(0, 6).map((items, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <LatestJobCards />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LatestJobs;
