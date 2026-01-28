import React from "react";

const CartProductImages = ({ info }) => {
  return (
    <div>
      {/* Desktop = vertical | Mobile = horizontal scroll */}
      <div
        className="
          flex flex-row lg:flex-col
          gap-4 lg:gap-6
          py-4 lg:py-6
          w-full lg:w-[70px]
          overflow-x-auto lg:overflow-x-hidden
          scrollbar-hide
          ml-0 lg:ml-5
          xl:sticky xl:top-0
        "
      >
        {info.map((item, index) => {
          const images = Object.values(item.images);

          return images.map((img, idx) => {
            // ✅ Skip rendering if image is null, undefined, or empty
            if (!img) return null;

            return (
              <div
                key={`${index}-${idx}`}
                className="
                  flex-shrink-0
                  w-[210px] h-[350px]
                  sm:w-[140px] sm:h-[160px]
                  md:w-[160px] md:h-[180px]
                  lg:w-full lg:h-[100px]
                "
              >
                <img
                  src={img}
                  alt={`product-${index}-img-${idx}`}
                  className="object-cover object-top w-full h-full rounded-md"
                />
              </div>
            );
          });
        })}
      </div>
    </div>
  );
};

export default CartProductImages;
