import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { MapPin, Clock, Users } from "lucide-react";
import { setSingleJob } from "@/redux/jobSlice";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

const JobDescription = () => {
  const { id } = useParams(); // ✅ Correct useParams
  const dispatch = useDispatch();
  const { singleJob } = useSelector((store) => store.job);
  const {user} = useSelector((store) => store.auth)

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isApplied, setIsApplied] = useState(false);

useEffect(() => {
  if (singleJob && user) {
    const applied = singleJob?.applications?.some(
      (application) => application.applicant === user?._id || false
    );
    setIsApplied(applied);
  }
}, [singleJob, user]);


  useEffect(() => {
    if (!id) return;

    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/get/${id}`, {
          withCredentials: true,
        });

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job)); // Redux me set
        } else {
          setError("Job not found");
        }
      } catch (err) {
        console.error(err);
        setError("Job not found");
      } finally {
        setLoading(false);
      }
    };

    fetchSingleJob();
  }, [id, dispatch]);

const applyJobHandler = async () => {
  try {
    const res = await axios.get(
      `${APPLICATION_API_END_POINT}/apply/${id}`,
      { withCredentials: true }
    );

    if (res.data.success) {
      toast.success(res.data.message);

      const updatedSingleJob = {
        ...singleJob,
        applications: [
          ...singleJob.applications,
          { applicant: user._id }
        ]
      };

      dispatch(setSingleJob(updatedSingleJob));
      setIsApplied(true);
    }
  } catch (error) {
    console.log(error);
    toast.error(error.response?.data?.message || "Apply failed");
  }
};


  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (error || !singleJob)
    return <div className="text-center py-20 text-red-500">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto my-10 p-5 bg-white rounded-2xl shadow-lg">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{singleJob.title}</h1>
          <p className="text-gray-500 mt-1">{singleJob.company?.name || "Company"}</p>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="px-3 py-1 text-xs rounded-full bg-[#E8FFF4] text-[#0EB570] font-medium">
              {singleJob.salary} LPA
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600 font-medium">
              {singleJob.position} Positions
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600 font-medium">
              {singleJob.jobType}
            </span>
          </div>
        </div>

        <button
        onClick={isApplied ? null : applyJobHandler}
          disabled={isApplied}
          className={`px-6 py-3 font-semibold rounded-xl text-white ${
            isApplied
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-[#0EB570] hover:bg-[#0aa25f] transition-all"
          }`}
        >
          {isApplied ? "Already Applied" : "Apply Now"}
        </button>
      </div>

      {/* Job Details */}
      <div className="mt-8 space-y-4">
        <div className="flex items-center gap-2 text-gray-700">
          <MapPin className="w-5 h-5 text-[#0EB570]" />
          <span>{singleJob.location || "India"}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <Clock className="w-5 h-5 text-[#0EB570]" />
          <span>{singleJob.jobType}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <Users className="w-5 h-5 text-[#0EB570]" />
          <span>{singleJob.applications?.length || 0} Applicants</span>
        </div>
        <div className="flex gap-2 text-gray-700">
          <span className="font-bold">Experience:</span>
          <span>{singleJob.experienceLevel} yrs</span>
        </div>
        <div className="flex gap-2 text-gray-700">
          <span className="font-bold">Description:</span>
          <span>{singleJob.description}</span>
        </div>
        <div className="flex gap-2 text-gray-700">
          <span className="font-bold">Posted On:</span>
          <span>{new Date(singleJob.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Requirements */}
      {singleJob.requirements?.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Requirements:
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            {singleJob.requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default JobDescription;
