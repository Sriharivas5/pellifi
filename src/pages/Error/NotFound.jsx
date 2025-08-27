import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/Login-Logo.png";
const Error404 = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F9FAFB] px-4">
      <div className="absolute top-8 left-8">
          <img src={logo} alt="Pellifi Logo" className="h-10 inline-block mr-2" />
      </div>
      
      <div className="text-center">
        <h2 className="text-[200px] font-bold text-[#111827] leading-none mb-2">404</h2>
        
        <p className="text-[28px] font-medium text-[#374151] mb-8">
          Connection Error!
        </p>
        
        <p className="text-[18px] text-[#6B7280] max-w-md mx-auto">
          We can't find the page that you're looking for 
        </p>
        
        <Link to="/dashboard">
        <button className="mt-10 px-6 py-3 bg-[#111827] text-white rounded-lg text-[16px] font-medium hover:bg-[#1F2937] transition-colors">
          Go Back Home
        </button>
        </Link>

      </div>
    </div>
  );
};

export default Error404;