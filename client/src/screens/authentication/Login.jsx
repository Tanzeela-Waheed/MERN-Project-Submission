import React, { useState } from 'react';
import axios from 'axios';
import apis from '../../config/apis';
import { ImMail } from "react-icons/im";
import { BsLockFill } from "react-icons/bs";
import { errorToast, successToast } from '../../helpers/toastify';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [user, setUser] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const loginHandler = async (e) => {
    e.preventDefault();
    
    if (!user.email || !user.password) {
      errorToast("Email and password are required");
      return;
    }

    setLoading(true);
    
    try {
      const { data } = await axios.post(`${apis.auth}/login`, user);
      
      if (data?.success) {
        successToast(data.message || "Login successful!");
        
        // ✅ IMPORTANT: DASHBOARD KE ACCORDING SAVE KARO
        // Dashboard "auth" check karta hai, isliye "auth" save karo
        localStorage.setItem("auth", JSON.stringify({
          token: data.token,
          user: data.user
        }));
        
        // ✅ ALTERNATIVELY: Token bhi alag se save kar do
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        
        // ✅ DIRECT REDIRECT WITHOUT TIMEOUT
        navigate("/dashboard");
        
      } else {
        errorToast(data?.error || "Login failed");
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
          Login
        </h2>

        <form onSubmit={loginHandler} className="space-y-3 sm:space-y-4">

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
          <div>
            <div className="flex items-center bg-[rgba(255,255,255,0.25)] rounded-2xl px-3 py-2 sm:px-4 sm:py-3 focus-within:ring-2 focus-within:ring-amber-700">
              <BsLockFill className="w-5 h-5 text-amber-900" />
              <input
                type="password"
                name="password"
                value={user.password}
                onChange={changeHandler}
                placeholder="Enter your password"
                className="ml-2 sm:ml-3 w-full bg-transparent outline-none text-sm sm:text-base text-amber-900 placeholder-amber-700"
                required
              />
            </div>

            {/* Forgot Password Link */}
            <div className="text-right mt-1 sm:mt-2">
              <span
                onClick={() => navigate('/forgot-password')}
                className="text-amber-900 font-semibold cursor-pointer hover:underline text-xs sm:text-sm"
              >
                Forgot Password?
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-amber-700 bg-opacity-85 text-white py-3 rounded-2xl font-bold text-sm sm:text-base hover:bg-amber-800 transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Signup Redirect */}
        <div className="mt-3 sm:mt-4 text-center text-amber-900 text-xs sm:text-sm">
          Don't have an account?{" "}
          <span
            onClick={() => navigate('/signup')}
            className="font-bold cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </div>

      </div>
    </div>
  );
};

export default Login;