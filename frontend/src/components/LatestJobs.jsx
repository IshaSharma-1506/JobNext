import React from "react";
import LatestJobCards from "./LatestJobCards";
import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import axios from "axios";
import { setAllJobs } from "@/redux/jobSlice";

const LatestJobs = () => {
  const { allJobs } = useSelector((store) => store.job);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/v1/job/get",
          { withCredentials: true }
        );
        console.log("LATEST JOBS API 👉", res.data);
        if (res.data.success) {
          dispatch(setAllJobs(res.data.jobs));
        }
      } catch (error) {
        console.error("Error fetching latest jobs:", error);
      }
    };

    fetchJobs();
  }, [dispatch]);

  return (
    <div className="max-w-7xl mx-auto mt-20 px-4">
      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight">
          <span className="text-[#0EB570]">Latest & Top</span>{" "}
          <span className="text-gray-800">Job Openings</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto mt-2">
          Discover top opportunities and apply to your dream job.
        </p>
      </div>

      {/* Card Grid */}
      {allJobs.length <= 0 ? (
        <div className="w-full flex flex-col items-center justify-center py-20 animate-fadeIn">
          <div className="text-3xl font-bold text-gray-800">No Jobs Found</div>
          <p className="text-gray-500 mt-2 text-center">
            Currently there are no job postings available.
            <br />
            Please check back later!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allJobs.slice(0, 6).map((job, i) => (
            <motion.div
              key={job._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <LatestJobCards job={job} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LatestJobs;
