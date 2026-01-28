import React from "react";
import DigitalIcons from "../Components/DigitalIcons";
import { useNavigate } from "react-router-dom";
import imagecard from "../assets/mastercard-visa.webp";

function Footer() {
  const navigate = useNavigate();

  const list = [
    { to: "who", value: "Who we Are" },
    { to: "who", value: "Our Responsibility" },
    { to: "who", value: "Service We Provide" },
    { to: "who", value: "Careers" },
    { to: "who", value: "Our Shop: First Floor, Dolmen Mall," },
  ];

  const list2 = [
    { to: "who", value: "Who we Are" },
    { to: "who", value: "Our Responsibility" },
    { to: "who", value: "Service We Provide" },
    { to: "who", value: "Careers" },
    { to: "who", value: "Our Shop: First Floor, Dolmen Mall," },
  ];

  const list3 = [
    { to: "who", value: "Privacy Policy" },
    { to: "who", value: "Refund Policy" },
    { to: "who", value: "Shipping Policy" },
    { to: "who", value: "Terms of Service" },
    { to: "who", value: "Legal" },
  ];

  return (
    <footer className="w-full bg-[#2F2F2F] px-4 md:px-10 py-8 text-white">
      
      {/* Links Section */}
      <div className="grid grid-cols-1 gap-[30px] md:grid-cols-3 md:gap-[200px] mb-2">
        
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-semibold">ABOUT</h3>
          {list.map((opt, index) => (
            <p
              key={index}
              onClick={() => navigate(`/${opt.to}`)}
              className="text-sm text-gray-400 cursor-pointer hover:underline"
            >
              {opt.value}
            </p>
          ))}
        </div>

        {/* Customer Service */}
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold uppercase">Customer Service</h3>
          {list2.map((opt, index) => (
            <p
              key={index}
              className="text-sm text-gray-400 cursor-pointer hover:underline"
            >
              {opt.value}
            </p>
          ))}
        </div>

        {/* Policies */}
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold uppercase">Policies</h3>
          {list3.map((opt, index) => (
            <p
              key={index}
              className="text-sm text-gray-400 cursor-pointer hover:underline"
            >
              {opt.value}
            </p>
          ))}
        </div>

      </div>

      {/* Social & Bottom Section */}
      <div className="mt-[80px] flex flex-col    md:flex-col lg:items-start  md:justify-center items-center gap-6 md:gap-0">

        {/* Social Icons */}
        <div className="flex gap-6 text-white text-[22px] mb-3">
          <i className="fa-brands fa-facebook"></i>
          <i className="fa-brands fa-instagram"></i>
          <i className="fa-brands fa-linkedin"></i>
          <i className="fa-brands fa-youtube"></i>
          <i className="fa-brands fa-tiktok"></i>
        </div>

        {/* Selector + Copyright + Card */}
        <div className="flex flex-col justify-center items-center w-[200px] md:w-full sm:flex-row lg:justify-between sm:items-center gap-4 md:gap-6">
          <DigitalIcons color="text-gray-400" />
          <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
            &copy; 2025 Baroque | Create By Ibrahim
          </p>
          <img onClick={() => navigate("/PaymentItem")}
            className="w-auto h-12"
            src={imagecard}
            alt="Payment Methods"
          />
        </div>
      </div>

    </footer>
  );
}

export default Footer;
