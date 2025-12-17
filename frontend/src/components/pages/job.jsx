import React from "react";
import { Bookmark } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Job = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div className="p-4 rounded-xl bg-[#F2F2F2] shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col gap-2">
      
      {/* Top Row: Company info + Bookmark */}
      <div className="flex justify-between items-start gap-3">
        <div className="flex items-start gap-4">
          <img
            src={
              job.company?.logo ||
              "https://img.freepik.com/premium-vector/creative-elegant-abstract-minimalistic-logo-design-vector-any-brand-company_1253202-137644.jpg"
            }
            alt={job.company?.name || "Company Logo"}
            className="w-12 h-12 rounded-full object-cover border"
          />
          <div>
            <p className="text-gray-600 text-lg font-medium">
              {job.company?.name || "Company Name"}
            </p>
            <p className="text-gray-600 text-sm">{job.location}</p>
            <p className="text-gray-500 text-sm mt-1">
              {new Date(job.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <button className="p-2 hover:bg-gray-100 rounded-full transition">
          <Bookmark className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* Job Details */}
      <h2 className="font-semibold text-gray-800 text-lg">{job.title}</h2>
      <p className="text-gray-600 text-sm">{job.description}</p>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mt-1">
        <span className="px-3 py-1 text-xs rounded-full bg-[#E8FFF4] text-[#0EB570] font-medium">
          ${job.salary}k
        </span>
        <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600 font-medium">
          {job.jobType}
        </span>
        <span className="px-3 py-1 text-xs rounded-full bg-[#E8FFF4] text-[#0EB570] font-medium">
          {job.position} positions
        </span>
        <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600 font-medium">
          {job.experienceLevel} yrs exp
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mt-4">
        <button
          onClick={() => navigate(`/description/${job._id}`)}
          className="flex-1 max-w-[100px] py-2 bg-[#f2f2f2] text-black text-sm font-semibold rounded-xl border border-gray-300 hover:bg-[#0a9159] hover:text-white transition-all"
        >
          Details
        </button>
        <button className="flex-1 min-w-[120px] py-2 bg-[#0EB570] text-white text-sm font-semibold rounded-xl hover:bg-[#0a9159] transition-all">
          Save for Later
        </button>
      </div>
    </div>
  );
};

export default Job;
