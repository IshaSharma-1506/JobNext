import { Mail, Lock, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { USER_API_END_POINT } from "../../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import store from "../../redux/store";
import { setAuthUser, setLoading } from "../../redux/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {loading} = useSelector(store => store.auth)
   const [input, setInput] = useState({
      email:"",
      password:"", 
      role:""
    });
  const eventChangeHandler = (e) => {
    setInput({...input, [e.target.name]:e.target.value})
  }
  const submitHandler = async (e) => {
    e.preventDefault();
    console.log("Sending → ", input);

    try {
      dispatch(setLoading(true));
     const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
      headers: {
        "Content-Type": "application/json"
      },
      withCredentials: true
    });
    if(res.data.success){
      dispatch(setAuthUser(res.data.user));  //user profile shown after login
      toast.success(res.data.message)
      navigate('/');
    }
    }catch(error) {
     toast.error(error.response?.data?.message || "Something went wrong")
    }finally{
      dispatch(setLoading(false));
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#e8fff4] to-white p-4">
      
      {/* Card */}
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
        
        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-center mb-2">
          Job<span className="text-[#0EB570]">Next</span>
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Welcome back! Please log in to continue.
        </p>

        {/* Form */}
        <form onSubmit={submitHandler} className="space-y-5">

          {/* Email */}
          <div className="space-y-1">
            <label className="text-gray-700 font-medium">Email Address</label>
            <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 focus-within:border-[#0EB570]">
              <Mail size={18} className="text-gray-500" />
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 outline-none"
                name="email"
                value={input.email}
                onChange={eventChangeHandler}
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-gray-700 font-medium">Password</label>
            <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 focus-within:border-[#0EB570]">
              <Lock size={18} className="text-gray-500" />
              <input
                type="password"
                placeholder="•••••••••"
                className="flex-1 outline-none"
                name="password"
                value={input.password}
                onChange={eventChangeHandler}
              />
            </div>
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
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button className="text-sm text-[#0EB570] hover:underline">
              Forgot password?
            </button>
          </div>
          {
            loading ? <button className="w-full my-4"><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Please Wait</button> : <button
            className="w-full py-2 bg-[#0EB570] text-white rounded-md font-semibold hover:bg-[#0aa25f] transition-all"
          >
            Login
          </button>
          }

          
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="text-gray-400 px-3 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Signup Link */}
        <p className="text-center text-gray-600 text-sm">
          Don't have an account?{" "}
          <Link to="/signup" className="text-[#0EB570] font-semibold hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
