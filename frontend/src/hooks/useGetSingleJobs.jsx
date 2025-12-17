import { setAllJobs, setSingleJob } from "@/redux/jobSlice";
import store from "@/redux/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";

const useGetSingleJobs = (jobId) => {
  const dispatch = useDispatch();
//   const { searchedQuery } = useSelector((store) => store.job);
  
};

export default useGetSingleJobs;
