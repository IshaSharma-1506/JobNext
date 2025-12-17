import { useState } from "react";
import axios from 'axios'
import { USER_API_END_POINT } from "../../utils/constant";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import store from "../../redux/store";
import { setLoading } from "../../redux/authSlice";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
function Signup() {
  const {loading, user} = useSelector(store => store.auth)
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [input, setInput] = useState({
    fullname:"",
    email:"",
    password:"",
    phoneNumber:"",
    role:"",
    file:"",
  });
  const eventChangeHandler = (e) => {
     console.log(e.target.name, e.target.value);
    setInput({...input, [e.target.name]:e.target.value})
  }
  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  }
  const submitHandler = async (e) => {
    e.preventDefault();
     const formData = new FormData();    //formdata object
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);
        if (input.file) {
            formData.append("file", input.file);
        }
    try {
      dispatch(setLoading(true));
    const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
      headers: { 'Content-Type': "multipart/form-data" },
      withCredentials: true
    });
    if(res.data.success){
      // navigate('/login');
      toast.success(res.data.message)
 
      setTimeout(() => {
      navigate('/login')
      }, 1000); // slight delay for toast
    }
    } catch(error) {
       toast.error(error.response?.data?.message || "Something went wrong");
       console.error(error)
    } finally {
      dispatch(setLoading(false));
    }
  }
   useEffect(()=>{
        if(user){
            navigate("/");
        }
    },[])
  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-[#e8fff4] to-white px-4">
        <form onSubmit={submitHandler} className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
          <h1 className="font-bold text-2xl text-center mb-6 text-gray-800">
            Create an Account
          </h1>

          {/* Full Name */}
          <div className="mb-4">
            <label className="block mb-1 text-gray-700 font-medium">
              Full Name
            </label>
            <input
              type="text"
              name="fullname"
              value={input.fullname}
              onChange={eventChangeHandler}
              placeholder="Enter your name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none 
              focus:ring-2 focus:ring-[#0EB570] focus:border-[#0EB570]"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block mb-1 text-gray-700 font-medium">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={input.email}
              onChange={eventChangeHandler}
              placeholder="example@gmail.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none 
              focus:ring-2 focus:ring-[#0EB570] focus:border-[#0EB570]"
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block mb-1 text-gray-700 font-medium">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={input.password}
              onChange={eventChangeHandler}
              placeholder="6-digit Password"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none 
              focus:ring-2 focus:ring-[#0EB570] focus:border-[#0EB570]"
            />
          </div>

          {/* Phone Number */}
          <div className="mb-5">
            <label className="block mb-1 text-gray-700 font-medium">
              Phone Number
            </label>
            <input
              type="number"
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={eventChangeHandler}
              placeholder="Phone Number"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none 
              focus:ring-2 focus:ring-[#0EB570] focus:border-[#0EB570]"
            />
          </div>

          {/* Role – Student / Recruiter */}
          <div className="mb-5">
            <label className="block mb-2 text-gray-700 font-medium">
              Select Role
            </label>

            <div className="flex items-center gap-5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="student"
                  checked={input.role === "student"}
                  onChange={eventChangeHandler}
                  className="w-4 h-4 text-[#0EB570] focus:ring-[#0EB570]"
                />
                <span className="text-gray-700">Student</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={input.role === "recruiter"}
                  onChange={eventChangeHandler}
                  className="w-4 h-4 text-[#0EB570] focus:ring-[#0EB570]"
                />
                <span className="text-gray-700">Recruiter</span>
              </label>
            </div>

            {/* Phone Number */}
          <div className="mb-5">
            <label className="block mb-1 text-gray-700 font-medium">
              Profile
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={changeFileHandler}
              className="cursor-pointer focus:ring-2 focus:ring-[#0EB570] focus:border-[#0EB570]"/>
          </div>
          </div>

          {/* Signup Button */}
          {
            loading ? <button className="w-full my-4"><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Please Wait</button> : <button
            className="w-full py-2 bg-[#0EB570] text-white rounded-md font-semibold hover:bg-[#0aa25f] transition-all"
          >
            Signup
          </button>
          }

          {/* Bottom Text */}
          <p className="text-center text-sm text-gray-600 mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-[#0EB570] font-medium hover:underline">
              Login
            </a>
          </p>
        </form>
      </div>
    </>
  );
}

export default Signup;
