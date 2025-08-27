import React, { useState } from 'react';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import logo from '../../assets/Login-Logo.png';
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="bg-gray-100 flex items-center justify-center min-h-screen font-['Poppins',_sans-serif]">
      <div className="bg-white p-12 rounded-2xl shadow-lg w-full max-w-md">
        <div className="flex justify-center mb-6">
          <img 
            alt="Pellifi logo" 
            className="h-10" 
            src={logo}
          />
        </div>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Login</h2>
        <form>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="username">
              Username*
            </label>
            <input
              className="w-full px-4 py-3 bg-blue-50 border-none rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="username"
              name="username"
              placeholder="Enter your user id"
              type="text"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="password">
              Password*
            </label>
            <div className="relative">
              <input
                className="w-full px-4 py-3 bg-blue-50 border-none rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                id="password"
                name="password"
                placeholder="Enter your password"
                type={showPassword ? "text" : "password"}
              />
              <span 
                className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                onClick={togglePasswordVisibility}
              >
                <span className="material-icons text-gray-400">
                  {showPassword ? <FaEye/> : <FaEyeSlash/>}
                </span>
              </span>
            </div>
          </div>
          <div className="text-right mb-8">
            <a className="text-xs text-gray-600 hover:underline" href="#">
              Forgot Password?
            </a>
          </div>
          <button
            className="w-full bg-blue-900 text-white font-semibold py-3 rounded-xl hover:bg-blue-800 transition-colors duration-300"
            type="submit"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;

