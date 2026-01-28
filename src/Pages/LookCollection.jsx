import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Lookcollection() {
  const navigate = useNavigate();

  const lookCollection = [
    {
      btn: "STITCHED",
      src: "https://baroque.pk/cdn/shop/files/53_1b1d9385-144f-4880-8e3d-3f033bbbffca.jpg?v=1767180017&width=800",
      type: "stitched",
      section: "OUR_OWN_LOOK",
    },
    {
      btn: "UNSTITCHED",
      src: "https://baroque.pk/cdn/shop/files/52_14dccd0a-0302-4ea0-a028-11327fa01edc.jpg?v=1767180016&width=800",
      type: "unstitched",
      section: "OUR_OWN_LOOK",
    },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full px-4 md:px-10">
      
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-center">

        {lookCollection.map((box, index) => (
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
                transition-transform duration-[6s]
                group-hover:scale-125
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

export default Lookcollection;
