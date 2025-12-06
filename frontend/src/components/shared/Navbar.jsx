import React, { useState, useRef, useEffect } from "react";
import { User, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import store from "../../redux/store";

const Navbar = () => {
  const location = useLocation();
  const hideSignUp = location.pathname === "/signup";
  const hideLogin = location.pathname === "/login";
  const {user} = useSelector(store => store.auth); 
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef(null);

  // Close popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white shadow-sm sticky top-0 z-50">
      <div className="flex items-center justify-between mx-auto max-w-6xl h-16 px-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Job<span className="text-[#0EB570]">Next</span>
        </h1>

        {/* Navbar Items */}
        <div className="flex items-center gap-8">
          <ul className="flex font-medium items-center gap-6 text-gray-700">
            <Link to="/">
              <li className="cursor-pointer hover:text-[#0EB570] duration-200">
                Home
              </li>
            </Link>
            <Link to="/jobs">
            <li className="cursor-pointer hover:text-[#0EB570] duration-200">
              Jobs
            </li>
            </Link>
            <Link to="/browse">
            <li className="cursor-pointer hover:text-[#0EB570] duration-200">
              Browse
            </li>
            </Link>
          </ul>

          {/* -------- Conditional Rendering Starts -------- */}
          {!user ? (
            <div className="flex gap-3">
              {!hideLogin && (
                <Link to="/login">
                  <button className="px-4 py-1 bg-[#0EB570] text-white rounded-md">
                    Login
                  </button>
                </Link>
              )}

              {!hideSignUp && (
                <Link to="/signup">
                  <button className="px-4 py-1 border border-[#0EB570] text-[#0EB570] rounded-md">
                    Signup
                  </button>
                </Link>
              )}
            </div>
          ) : (
            <div className="relative" ref={popoverRef}>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 focus:outline-none"
              >
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwGpJwjxycNjEhbtaodjkXR3g2rodmotx0fw&s"
                  alt="User"
                  className="w-9 h-9 rounded-full cursor-pointer"
                />
              </button>

              {/* Popover */}
              {isOpen && (
                <div className="absolute right-0 mt-3 w-60 bg-white border border-gray-200 rounded-xl shadow-lg z-20 p-3 animate-fadeIn">
                  {/* Header */}
                  <div className="flex items-center gap-3 p-2 border-b pb-3">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwGpJwjxycNjEhbtaodjkXR3g2rodmotx0fw&s"
                      alt="User"
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <span className="font-semibold text-gray-900">
                        Isha Sharma
                      </span>
                      <span className="block text-xs text-gray-500">
                        lorem ipsum dolor sit amet
                      </span>
                    </div>
                  </div>

                  {/* Menu */}
                  <ul className="flex flex-col mt-2">
                    <li className="px-4 py-2 rounded-md hover:bg-gray-100 cursor-pointer flex items-center gap-3">
                      <User size={18} className="text-gray-700" />
                      <Link to="/viewprofile">
                      <span>View Profile</span>
                      </Link>
                    </li>

                    <li className="px-4 py-2 rounded-md hover:bg-gray-100 cursor-pointer flex items-center gap-3">
                      <LogOut size={18} className="text-gray-700" />
                      <span>Logout</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}
          {/* -------- Conditional Rendering Ends -------- */}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
