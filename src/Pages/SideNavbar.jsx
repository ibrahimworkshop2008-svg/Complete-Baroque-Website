import React from "react";
import DigitalIcons from "../Components/DigitalIcons";

const SideNavbar = ({ isOpen, toggleSidebar }) => {
  const icons = [
    { class: "fa-brands fa-facebook" },
    { class: "fa-brands fa-instagram" },
    { class: "fa-brands fa-linkedin" },
    { class: "fa-brands fa-tiktok" },
  ];

  const options = [
    { name: "CHANTELLE", icon: "fa-solid fa-arrow-right" },
    { name: "UNSTITCHED", icon: "fa-solid fa-arrow-right" },
    { name: "STITCHED", icon: "fa-solid fa-arrow-right" },
    { name: "READY TO WEAR", icon: "fa-solid fa-arrow-right" },
    { name: "ESSENTIAL", icon: "fa-solid fa-arrow-right" },
    { name: "SPECIAL PRICES", icon: "fa-solid fa-arrow-right" },
    { name: "SHAWLS", icon: "fa-solid fa-arrow-right" },
  ];

  return (
    <div
      className={`
        fixed top-0 left-0 z-40 h-screen
        bg-white p-4 pr-7
        shadow-[26px_1px_150px_-69px_rgba(0,0,0,0.58)]
        transition-all duration-500 ease-in-out
        
        w-full sm:w-[80%] md:w-[50%] lg:w-[33vw]

        ${isOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}
      `}
    >
      {/* Close Button */}
      <div className="w-full h-[40px] text-right">
        <i
          className="fa-solid fa-xmark cursor-pointer text-[#151515] text-[20px]"
          onClick={toggleSidebar}
        ></i>
      </div>

      {/* Menu */}
      <ul className="min-h-[60%] w-full flex flex-col justify-between">
        {options.map((opt, index) => (
          <li
            key={index}
            className="cursor-pointer tracking-wide text-[15px] flex justify-between py-[18px] border-b border-[#0000003b]"
          >
            {opt.name}
            <i className={`${opt.icon} text-[#272626c4]`}></i>
          </li>
        ))}
      </ul>

      {/* Social Icons */}
      <div className="mt-4 w-full flex gap-[25px] items-center">
        {icons.map((icon, index) => (
          <i
            key={index}
            className={`${icon.class} text-[22px] text-[#1C1C1C] hover:text-pink-500 transition cursor-pointer`}
          ></i>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="w-full h-[60px] flex border-t border-[#0000007c] items-center absolute bottom-0 left-0">
        <DigitalIcons marginLeft="ml-2" />
      </div>
    </div>
  );
};

export default SideNavbar;
