"use client";
import { useState } from "react";
import { FaEye, FaEyeSlash, FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import Link from "next/link";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!username || !email || !password) {
      toast.error("Please fill all the fields");
      return;
    }

    try {
      const response = await axios.post("/api/Auth/Signup", {
        username,
        email,
        password,
      });

      if (response.status === 200) {
        const { token, role, message } = response.data;

        sessionStorage.setItem("token", token);
        sessionStorage.setItem("role", role);
        sessionStorage.setItem("email", email);
        sessionStorage.setItem("username", username);

        toast.warning(message || "OTP sent to your email!");

        setTimeout(() => {
          window.location.href = "/Auth/otp";
        }, 1000);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-4">
      <ToastContainer />
      <div className="flex flex-col md:flex-row w-full h-auto max-w-4xl bg-white rounded-sm shadow-lg overflow-hidden">
        
        {/* Left Side Image */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-4">
          <img
            src="/image/App-mon.gif"
            alt="Login"
            className="h-[400px] w-auto object-cover"
          />
        </div>

        {/* Divider Line */}
        <div className="hidden md:block w-px bg-gray-300"></div>

        {/* Right Side Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Signup to Your Account
          </h1>

          {/* Username Field */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-1 flex items-center gap-2">
              <FaUser className="text-[#0150FF]" /> Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-2 py-2 border-b-2 border-[#271cce] focus:outline-none focus:border-[#271cce]"
            />
          </div>

          {/* Email Field */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-1 flex items-center gap-2">
              <FaEnvelope className="text-[#0150FF]" /> Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-2 py-2 border-b-2 border-[#271cce] focus:outline-none focus:border-[#271cce]"
            />
          </div>

          {/* Password Field */}
          <div className="mb-6 relative">
            <label className="block text-gray-700 font-medium mb-1 flex items-center gap-2">
              <FaLock className="text-[#0150FF]" /> Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-2 py-2 border-b-2 border-[#271cce] focus:outline-none focus:border-[#271cce] pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-10 text-lg text-[#0150FF]"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Signup Button */}
          <button
            type="button"
            onClick={handleSignup}
            className="w-full bg-[#0150FF] text-white py-2 rounded-sm font-semibold hover:bg-[#013ECC] transition"
          >
            Signup
          </button>

          {/* Forget Password */}
          <div className="text-center mt-4">
            <span>
              Do you have an account?
              <Link href="../Login" className="text-[#0150FF] ml-2">
                Login Account
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
