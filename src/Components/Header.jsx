import React from "react";
import { useNavigate } from "react-router-dom";
import HeaderRightoption from "./HeaderRightoption";

const Header = ({ toggleSidebar }) => {
  const navigate = useNavigate();

  return (
    <div
      className="
        w-full h-[65px]
        flex items-center justify-between
        px-4 sm:px-6 md:px-10
        absolute top-20px z-30
        bg-transparent hover:bg-white
        transition-colors duration-300
      "
    >
      {/* Menu Icon */}
      <div className="flex items-center">
        <i
          className="text-[24px] sm:text-[26px] text-black ri-menu-fill cursor-pointer"
          onClick={toggleSidebar}
        ></i>
      </div>

      {/* Logo */}
      <div
        onClick={() => navigate("/")}
        className="absolute flex items-center justify-center -translate-x-1/2 cursor-pointer  left-1/2"
      >
        <img
          src="https://baroque.pk/cdn/shop/files/LOGO_PNG_V01_ca621119-9615-4843-a4c7-3cbf07d1452a.png?v=1727526585&width=280"
          alt="Logo"
          className="
            h-[28px] sm:h-[32px] md:h-[36px]
            w-auto
          "
        />
      </div>

      {/* Right Options */}
      <div className="flex items-center">
        <HeaderRightoption />
      </div>
    </div>
  );
};

export default Header;
