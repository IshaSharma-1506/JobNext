import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import FilterCard from "./FilterCard";
import Job from "./Job";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/get`, {
          withCredentials: true,
        });

        console.log("Jobs API response:", res.data);

        if (res.data && res.data.success && Array.isArray(res.data.jobs)) {
          setJobs(res.data.jobs);
        } else {
          setJobs([]);
        }
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto mt-5">
        <div className="flex gap-5">
          {/* Filter Sidebar */}
          <div className="w-1/5">
            <FilterCard />
          </div>

          {/* Jobs List */}
          <div className="flex-1 h-[88vh] overflow-y-auto pb-5">
            {loading ? (
              <p className="text-gray-500">Loading jobs...</p>
            ) : jobs.length === 0 ? (
              <span className="text-red-500 font-bold">Jobs not found</span>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {jobs.map((job) => (
                  <Job key={job._id} job={job} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
