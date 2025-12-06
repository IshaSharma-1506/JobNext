import React from "react";

const filterData = [
  {
    fitlerType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai", "Indore"],
  },
  {
    fitlerType: "Industry",
    array: [
      "Frontend Developer",
      "Backend Developer",
      "FullStack Developer",
      "MernStack Developer",
      "Data Analyst",
    ],
  },
  {
    fitlerType: "Salary",
    array: ["0-40k", "42-1lakh", "1lakh to 5lakh", "5lakh to 10lakh"],
  },
];

const FilterCard = () => {
  return (
    <div className="w-full bg-white p-3 rounded-md">
      <h1 className="font-bold text-lg">Filter Jobs</h1>
      <hr className="mt-3 mb-4" />

      {filterData.map((data, index) => (
        <div key={index} className="mb-4">
          <h1 className="font-semibold text-gray-800 text-md mb-2">
            {data.fitlerType}
          </h1>

          {data.array.map((item, i) => (
            <div key={i} className="flex items-center gap-2 mb-1">
              <input type="radio" className="w-3 h-3" />
              <label className="text-gray-700 text-sm">{item}</label>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default FilterCard;
