import React from "react";

const JobDescription = () => {
  const isApplied = true;
  return (
    <div className="max-w-7xl mx-auto my-10 p-5">
      <div className="flex items-center justify-between m-5 p-2">
        <div>
          <h1 className="font-bold text-xl font-serif">Frontend Developer</h1>
          <div className="flex items-center gap-2 mt-4">
            <span className="px-4 py-1 text-xs rounded-full text-blue-500 font-medium border border-gray-200">
              Positions
            </span>
            <span className="px-4 py-1 text-xs rounded-full text-[#F83002] font-medium border border-gray-200">
              Job Type
            </span>
            <span className="px-4 py-1 text-xs rounded-full text-[#7209b7] font-medium border border-gray-200">
              Salary
            </span>
          </div>
        </div>
        <button
          disabled={isApplied}
          className={`px-4 py-3 font-bold rounded-2xl text-white ${
            isApplied
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-[#0EB570] hover:bg-[#0aa25f] transition-all"
          }`}
        >
          {isApplied ? "Already Applied" : "Apply Now"}
        </button>
      </div>
      <h1 className="border-b-2 border-b-gray-300 font-medium py-4 px-3">
        Job Description
      </h1>
      <div className="my-4">
        <h1 className="font-bold my-1">
          Role: <span className="pl-4 font-normal text-gray-800">title</span>
        </h1>
        <h1 className="font-bold my-1">
          Location:{" "}
          <span className="pl-4 font-normal text-gray-800">location</span>
        </h1>
        <h1 className="font-bold my-1">
          Description:{" "}
          <span className="pl-4 font-normal text-gray-800">description</span>
        </h1>
        <h1 className="font-bold my-1">
          Experience:{" "}
          <span className="pl-4 font-normal text-gray-800">experience yrs</span>
        </h1>
        <h1 className="font-bold my-1">
          Salary:{" "}
          <span className="pl-4 font-normal text-gray-800">salary LPA</span>
        </h1>
        <h1 className="font-bold my-1">
          Total Applicants:{" "}
          <span className="pl-4 font-normal text-gray-800">applications</span>
        </h1>
        <h1 className="font-bold my-1">
          Posted Date:{" "}
          <span className="pl-4 font-normal text-gray-800">createdAt</span>
        </h1>
      </div>
    </div>
  );
};

export default JobDescription;
