import React from "react";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0b0d0f] text-gray-300 py-14 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>
          <h1 className="text-3xl font-bold text-white">
            Job<span className="text-[#0EB570]">Nest</span>
          </h1>
          <p className="mt-4 text-gray-400">
            Your trusted platform to find opportunities that match your skills, goals, and future. 
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-5">
            <a className="hover:text-[#0EB570] cursor-pointer">
              <Facebook />
            </a>
            <a className="hover:text-[#0EB570] cursor-pointer">
              <Instagram />
            </a>
            <a className="hover:text-[#0EB570] cursor-pointer">
              <Linkedin />
            </a>
            <a className="hover:text-[#0EB570] cursor-pointer">
              <Twitter />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-3">
            <li className="hover:text-[#0EB570] cursor-pointer">About Us</li>
            <li className="hover:text-[#0EB570] cursor-pointer">Browse Jobs</li>
            <li className="hover:text-[#0EB570] cursor-pointer">Top Companies</li>
            <li className="hover:text-[#0EB570] cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Job Categories */}
        <div>
          <h3 className="text-xl font-semibold text-white">Categories</h3>
          <ul className="mt-4 space-y-3">
            <li className="hover:text-[#0EB570] cursor-pointer">Frontend Developer</li>
            <li className="hover:text-[#0EB570] cursor-pointer">Backend Developer</li>
            <li className="hover:text-[#0EB570] cursor-pointer">Full-Stack Jobs</li>
            <li className="hover:text-[#0EB570] cursor-pointer">Remote Jobs</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold text-white">Subscribe</h3>
          <p className="mt-4 text-gray-400 text-sm">
            Get latest job alerts directly to your inbox.
          </p>

          <div className="flex mt-5">
            <input
              type="text"
              placeholder="Enter your email"
              className="p-2 w-full rounded-l-lg text-gray-500 border"
            />
            <button className="bg-[#0EB570] px-5 rounded-r-lg text-white font-semibold hover:bg-[#0a9159]">
              Send
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-14 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} JobNest — All Rights Reserved.
      </div>
    </footer>
  );
} 
export default Footer;