import React from "react";
import { Briefcase, MapPin, Clock } from "lucide-react";

const LatestJobCards = () => {
  return (
    <div className="rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 bg-[#f2f2f2] cursor-pointer">
      {/* Company + Logo */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
          <Briefcase className="w-6 h-6 text-[#0EB570]" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Frontend Developer
          </h2>
          <p className="text-sm text-gray-500">Google Inc.</p>
        </div>
      </div>

      {/* Job Details */}
      <div className="mt-4 space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#0EB570]" />
          <span>California, USA</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#0EB570]" />
          <span>Full Time • 2 days ago</span>
        </div>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="px-3 py-1 text-xs rounded-full bg-[#E8FFF4] text-[#0EB570] font-medium">
          $80k - $120k
        </span>
        <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600 font-medium">
          Remote
        </span>
        <span className="px-3 py-1 text-xs rounded-full bg-gray-100 font-medium bg-[#E8FFF4 text-[#0EB570]">12 positions</span>
      </div>

      {/* Apply Button */}
      <button className="w-full mt-5 py-2 bg-[#0EB570] text-white text-sm font-semibold rounded-xl hover:bg-[#0a9159] transition-all">
        Apply Now
      </button>
    </div>
  );
};
export default LatestJobCards;
