import React from "react";
import Navbar from "./shared/Navbar";
import Job from "./pages/job";

const randomJobs = [1, 2, 3, 4, 5, 6, 7,8 ];

const Browse = () => {
  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto my-10">
        <h1 className="font-bold text-xl my-10 mx-5">
          Search Result ({randomJobs.length})
        </h1>
        <div className="grid grid-cols-3 gap-4 mx-2">
          {randomJobs.map((item, index) => {
            return <Job />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Browse;
