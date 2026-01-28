import React from "react";
import { useNavigate } from "react-router-dom";

function Forthcol() {
  const navigate = useNavigate();

  const boxInfo = [
    {
      src: "https://baroque.pk/cdn/shop/files/62_4c46dca2-c804-4652-adfc-8bcab65efd30.jpg?v=1767180389&width=500",
      btn: "ENSEMBLES",
      type: "ensembles",
      section: "ESSENTIAL",
    },
    {
      src: "https://baroque.pk/cdn/shop/files/107_bbfb0bb9-7dc6-49e3-9e55-8e1a2061c2ed.jpg?v=1767180145&width=500",
      btn: "SHAWLS",
      type: "shawls",
      section: "ESSENTIAL",
    },
    {
      src: "https://baroque.pk/cdn/shop/files/69_b97cc7b8-6dcb-4842-87e0-0a190aa78b22.jpg?v=1762510465&width=500",
      btn: "DUPATTAS",
      type: "dupattas",
      section: "ESSENTIAL",
    },
  ];

  return (
    <div className="w-full px-4 md:px-10 py-6">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {boxInfo.map((box, index) => (
          <div
            key={index}
            onClick={() =>
              navigate(`/Product/${box.section}/${box.type}/${box.btn}`)
            }
            className="
              relative group overflow-hidden cursor-pointer
              aspect-[3/4]
            "
          >
            {/* Image */}
            <img
              src={box.src}
              alt={box.btn}
              className="
                w-full h-full object-cover
                transition-transform duration-[2s]
                group-hover:scale-110
              "
            />

            {/* Button */}
            <button
              className="
                absolute bottom-6 left-1/2 -translate-x-1/2
                bg-[#DDDDDD] px-8 py-3
                text-sm md:text-base tracking-wider fancy-btn
              "
            >
              {box.btn}
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Forthcol;
