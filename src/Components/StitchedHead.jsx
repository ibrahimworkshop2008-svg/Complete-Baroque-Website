import React from "react";

function Stitchedproductnavbar() {
  const menu = [
    { class: "ri-menu-2-line" },
    { class: "ri-menu-4-line" },
    { class: "ri-menu-fill" },
  ];

  return (
    <div className="h-[8vh] border-y border-gray-300 flex justify-between items-center px-2 sm:px-4 md:px-6">
      {/* Left menu icons */}
      <div className="flex items-center gap-2 pr-2 text-gray-500 border-r border-gray-300 sm:gap-3 md:gap-4 sm:pr-4 md:pr-6">
        {menu.map((item, index) => (
          <i
            key={index}
            className={`${item.class} cursor-pointer text-[20px] sm:text-[22px] md:text-[23px]`}
          ></i>
        ))}
      </div>

      {/* Center text */}
      <h3 className="text-gray-700 text-[14px] sm:text-[16px] md:text-[17px] font-bold tracking-wide">
        176 PRODUCTS
      </h3>

      {/* Right sort */}
      <div>
        <h3 className="border-l border-gray-300 pl-2 sm:pl-3 md:pl-5 text-gray-500 text-[12px] sm:text-[14px] md:text-[15px] cursor-pointer flex items-center gap-1">
          SORT BY <i className="fa-solid fa-circle-chevron-down"></i>
        </h3>
      </div>
    </div>
  );
}

export default Stitchedproductnavbar;
