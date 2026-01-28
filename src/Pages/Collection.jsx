import React from "react";
import { useNavigate } from "react-router-dom";

function Thirdcel() {
  const navigate = useNavigate();

  const collection = [
    {
      type: "stitchedClothe",
      src: "https://baroque.pk/cdn/shop/files/52_30c96fb8-2a2c-4a7e-9050-b607b2ba9ecf.jpg?v=1767179930&width=800",
      btn: "STITCHED",
      section: "CHANTELLE_COLLECTION",
    },
    {
      type: "unstitchedClothe",
      src: "https://baroque.pk/cdn/shop/files/64_bdf5b6fd-035a-4eba-a839-1e139a3b2e8c.jpg?v=1767179953&width=800",
      btn: "UNSTITCHED",
      section: "CHANTELLE_COLLECTION",
    },
  ];

  return (
    <div className="min-h-screen w-full px-4 md:px-10">
      
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-center">

        {collection.map((box, index) => (
          <div
            key={index}
            onClick={() =>
              navigate(`/Product/${box.section}/${box.type}/${box.btn}`)
            }
            className="
              w-full lg:w-1/2
              aspect-[3/4]
              relative group overflow-hidden cursor-pointer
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

export default Thirdcel;
