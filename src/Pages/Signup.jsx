import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import { handleError } from "../utils";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [sign, setSign] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSign((prev) => ({ ...prev, [name]: value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();
    const { name, email, password, role } = sign;

    if (!name || !email || !password || !role) {
      return handleError("All fields are required");
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", sign);
      navigate("/login");
    } catch (error) {
      handleError(error.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F3F3F3] flex items-center justify-center px-4">
      <div
        className="
          w-full
          max-w-md sm:max-w-lg
          bg-[#EAEAEA]
          rounded-xl
          p-5 sm:p-7
        "
      >
        {/* Logo */}
        <div
          className="h-[50px] flex items-center justify-center mb-5 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            className="h-[40px] sm:h-[50px]"
            src="https://cdn.shopify.com/s/files/1/2277/5269/files/Baroque_logo_24-Aug-2023_200x60@2x.png?v=1692878661.webp"
            alt="logo"
          />
        </div>

        {/* Headings */}
        <h1 className="font-bold text-[22px] sm:text-[25px]">
          Sign up
        </h1>
        <h2 className="text-[14px] sm:text-[16px] mt-1 tracking-wider">
          Please fill the requirement
        </h2>

        {/* Form */}
        <form className="flex flex-col gap-3 mt-4" onSubmit={handleClick}>
          <input
            onChange={handleChange}
            value={sign.name}
            name="name"
            placeholder="Name"
            className="px-3 py-3 text-sm bg-transparent border border-slate-800 rounded-xl placeholder-black/70 sm:text-base"
          />

          <input
            onChange={handleChange}
            value={sign.email}
            name="email"
            type="email"
            placeholder="Email"
            className="px-3 py-3 text-sm bg-transparent border border-slate-800 rounded-xl placeholder-black/70 sm:text-base"
          />

          <input
            onChange={handleChange}
            value={sign.password}
            name="password"
            type="password"
            placeholder="Password"
            className="px-3 py-3 text-sm bg-transparent border border-slate-800 rounded-xl placeholder-black/70 sm:text-base"
          />

          <select
            name="role"
            onChange={handleChange}
            value={sign.role}
            className="w-full px-4 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-md cursor-pointer focus:ring-2 focus:ring-black sm:text-base"
          >
            <option value="" disabled>
              Select Role
            </option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button
            type="submit"
            className="mt-3 py-3 bg-black text-white rounded-lg text-[16px] sm:text-[18px] tracking-wider"
          >
            Continue
          </button>
        </form>

        {/* Login link */}
        <p className="mt-3 text-sm text-center text-gray-600">
          Already have an account?
          <span
            onClick={() => navigate("/login")}
            className="ml-1 text-[#000096] underline cursor-pointer"
          >
            Login
          </span>
        </p>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Signup;
