import React, { useState } from 'react';
import axios from 'axios';
import apis from '../../config/apis';
import { ImUser, ImMail } from "react-icons/im";
import { BsLockFill } from "react-icons/bs";
import { errorToast, successToast } from '../../helpers/toastify';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [user, setUser] = useState({ 
    name: "", 
    email: "", 
    password: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const signupHandler = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!user.email || !user.password) {
      errorToast("Email and password are required");
      return;
    }
    
    if (user.password !== user.confirmPassword) {
      errorToast("Passwords do not match");
      return;
    }
    
    if (user.password.length < 6) {
      errorToast("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    
    try {
      const { data } = await axios.post(`${apis.auth}/signup`, {
        email: user.email,
        password: user.password,
        name: user.name
      });
      
      if (data?.success) {
        successToast(data.message || "Registration successful!");
        
        // Save token and user data
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        
        // Redirect to home
        setTimeout(() => {
          navigate("/login");
        }, 1500);
        
      } else {
        errorToast(data?.error || "Registration failed");
      }
    } catch (err) {
      errorToast(err.response?.data?.error || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#f0e6d2]">
      <div className="bg-[rgba(210,180,140,0.85)] backdrop-blur-md rounded-3xl shadow-xl w-full max-w-xs sm:max-w-sm p-6 sm:p-8 transform transition duration-700 hover:scale-105">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-amber-900 mb-4 sm:mb-6">
          Sign Up
        </h2>

        <form onSubmit={signupHandler} className="space-y-3 sm:space-y-4">

          {/* Name Input */}
          <div className="flex items-center bg-[rgba(255,255,255,0.25)] rounded-2xl px-3 py-2 sm:px-4 sm:py-3 focus-within:ring-2 focus-within:ring-amber-700">
            <ImUser className="w-5 h-5 text-amber-900" />
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={changeHandler}
              placeholder="Your Name (Optional)"
              className="ml-2 sm:ml-3 w-full bg-transparent outline-none text-sm sm:text-base text-amber-900 placeholder-amber-700"
            />
          </div>

          {/* Email Input */}
          <div className="flex items-center bg-[rgba(255,255,255,0.25)] rounded-2xl px-3 py-2 sm:px-4 sm:py-3 focus-within:ring-2 focus-within:ring-amber-700">
            <ImMail className="w-5 h-5 text-amber-900" />
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={changeHandler}
              placeholder="Enter your email"
              className="ml-2 sm:ml-3 w-full bg-transparent outline-none text-sm sm:text-base text-amber-900 placeholder-amber-700"
              required
            />
          </div>

          {/* Password Input */}
          <div className="flex items-center bg-[rgba(255,255,255,0.25)] rounded-2xl px-3 py-2 sm:px-4 sm:py-3 focus-within:ring-2 focus-within:ring-amber-700">
            <BsLockFill className="w-5 h-5 text-amber-900" />
            <input
              type="password"
              name="password"
              value={user.password}
              onChange={changeHandler}
              placeholder="Enter password (min. 6 chars)"
              className="ml-2 sm:ml-3 w-full bg-transparent outline-none text-sm sm:text-base text-amber-900 placeholder-amber-700"
              required
              minLength="6"
            />
          </div>

          {/* Confirm Password Input */}
          <div className="flex items-center bg-[rgba(255,255,255,0.25)] rounded-2xl px-3 py-2 sm:px-4 sm:py-3 focus-within:ring-2 focus-within:ring-amber-700">
            <BsLockFill className="w-5 h-5 text-amber-900" />
            <input
              type="password"
              name="confirmPassword"
              value={user.confirmPassword}
              onChange={changeHandler}
              placeholder="Confirm password"
              className="ml-2 sm:ml-3 w-full bg-transparent outline-none text-sm sm:text-base text-amber-900 placeholder-amber-700"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-amber-700 bg-opacity-85 text-white py-3 rounded-2xl font-bold text-sm sm:text-base hover:bg-amber-800 transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        {/* Login Redirect */}
        <div className="mt-3 sm:mt-4 text-center text-amber-900 text-xs sm:text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate('/login')}
            className="font-bold cursor-pointer hover:underline"
          >
            Login
          </span>
        </div>

        {/* Terms */}
        <p className="mt-4 text-center text-xs text-amber-800">
          By signing up, you agree to our Terms & Privacy Policy
        </p>

      </div>
    </div>
  );
};

export default Signup;