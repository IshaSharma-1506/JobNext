import React from "react";
import { Bookmark } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Job = ({ item }) => {
  const navigate = useNavigate();
  const jobId = "465464646"
  return (
    <div className="p-4 rounded-xl bg-[#F2F2F2] shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col gap-2">
      {/* TOP ROW: Logo + Company Info + Bookmark */}
      <div className="flex justify-between items-start gap-3">
        {/* Logo + Company Info */}
        <div className="flex items-start gap-4">
          <img
            src={
              "https://img.freepik.com/premium-vector/creative-elegant-abstract-minimalistic-logo-design-vector-any-brand-company_1253202-137644.jpg?semt=ais_hybrid&w=740&q=80"
            }
            alt="Company Logo"
            className="w-12 h-12 rounded-full object-cover border"
          />
          <div>
            <p className="text-gray-600 text-lg font-medium">
            Company Name
            </p>
            <p className="text-gray-600 text-sm">India</p>
            <p className="text-gray-500 text-sm mt-1">
              {item?.posted || "2 days ago"}
            </p>
          </div>
        </div>

        {/* Bookmark */}
        <button className="p-2 hover:bg-gray-100 rounded-full transition">
          <Bookmark className="w-5 h-5 text-gray-700" />
        </button>
      </div>
      <h2 className="font-semibold text-gray-800 text-lg">
        Job Title
      </h2>
      <p className="text-gray-600 text-sm">Job description goes here</p>
      {/* Badges */}
      <div className="flex flex-wrap gap-2 mt-1">
        <span className="px-3 py-1 text-xs rounded-full bg-[#E8FFF4] text-[#0EB570] font-medium">
          $80k - $120k
        </span>
        <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600 font-medium">
          Remote
        </span>
        <span className="px-3 py-1 text-xs rounded-full bg-gray-100 font-medium bg-[#E8FFF4 text-[#0EB570]">
          12 positions
        </span>
      </div>
      <div className="flex flex-wrap gap-3 mt-4">
        <button onClick={() => navigate(`/description/${jobId}`)} className="flex-1 max-w-[100px] py-2 bg-[#f2f2f2] text-black text-sm font-semibold rounded-xl border border-gray-300 hover:bg-[#0a9159] hover:text-white transition-all">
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
