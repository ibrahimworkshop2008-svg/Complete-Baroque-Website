import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        data
      );

      const token = res.data.token;
      const role = res.data.user.role;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      toast.success("Login Successful");

      if (token && role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      toast.error("Invalid credentials", err);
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
          onClick={() => navigate("/")}
          className="h-[50px] flex items-center justify-center mb-5 cursor-pointer"
        >
          <img
            className="h-[40px] sm:h-[50px]"
            src="https://cdn.shopify.com/s/files/1/2277/5269/files/Baroque_logo_24-Aug-2023_200x60@2x.png?v=1692878661.webp"
            alt="logo"
          />
        </div>

        {/* Headings */}
        <h1 className="font-bold text-[22px] sm:text-[25px]">
          Login
        </h1>
        <h2 className="text-[14px] sm:text-[16px] mt-1 tracking-wider">
          Please fill the requirement
        </h2>

        {/* Form */}
        <form
          className="flex flex-col gap-3 mt-4"
          onSubmit={handleSubmit}
        >
          <input
            onChange={handleChange}
            value={data.email}
            name="email"
            type="email"
            placeholder="Email"
            className="px-3 py-3 text-sm bg-transparent border border-slate-800 rounded-xl placeholder-black/70 sm:text-base"
          />

          <input
            onChange={handleChange}
            value={data.password}
            name="password"
            type="password"
            placeholder="Password"
            className="px-3 py-3 text-sm bg-transparent border border-slate-800 rounded-xl placeholder-black/70 sm:text-base"
          />

          <button
            type="submit"
            className="mt-3 py-3 bg-black text-white rounded-lg text-[16px] sm:text-[18px] tracking-wider"
          >
            Login
          </button>
        </form>

        {/* Signup link */}
        <p className="mt-3 text-sm text-center text-gray-600">
          Don&apos;t have an account?
          <span
            onClick={() => navigate("/signup")}
            className="ml-1 text-[#000096] underline cursor-pointer"
          >
            Sign Up
          </span>
        </p>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Login;
