import React from "react";

const StitchedSecondpart = ({ title }) => {
  const opt = [
    { value: "formal" },
    { value: "summer" },
    { value: "velvet" },
    { value: "winter" },
  ];

  return (
    <div className="mt-12 sm:mt-16 min-h-[40vh] w-full flex flex-col justify-center items-center gap-8 sm:gap-12 px-4">
      {/* Title */}
      <h1 className="text-[#0a0a0a] text-[28px] sm:text-[36px] md:text-[40px] font-[400] tracking-wide text-center">
        {title}
      </h1>

      {/* Options */}
      <ul className="flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-14 text-[16px] sm:text-[17px] md:text-[17px] font-[400] text-[#bbb7b7]">
        {opt.map((item, index) => (
          <li
            key={index}
            className="uppercase text-[16px] sm:text-[17px] md:text-[18px] hover:text-[#1f1d1d] transition-colors cursor-pointer"
          >
            {item.value}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StitchedSecondpart;
