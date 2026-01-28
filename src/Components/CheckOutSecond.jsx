import React, { useContext } from "react";
import ProductContext from "../Context/ProductContext";

function Forthsecond() {
  const { cart, removeFromCart } = useContext(ProductContext);

  console.log(cart)
  if (!cart || cart.length === 0) {
    return (
      <h2 className="p-6 text-sm text-center uppercase sm:text-base">
        No items in cart (Select a product)
      </h2>
    );
  }

  return (
    <div className="p-4 sm:p-6 w-full max-h-[50vh] overflow-y-auto">
      {cart.map((item) => (
        <div
          key={`${item.id}-${item.type}`}
          className="flex flex-col w-full gap-4 p-4 border-b border-gray-300 sm:flex-row sm:gap-4"
        >
          {/* Image */}
          <div className="w-[50%] h-[200px] sm:w-[30%] lg:w-[30%]  sm:h-[200px]">
            <img
              src={item.image}
              alt={item.title}
              className="object-cover object-top w-full h-full rounded"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between flex-1 sm:ml-4">
            <div>
              <span className="text-[12px] sm:text-[14px] tracking-wider uppercase block mb-2">
                {item.type}
              </span>

              <h3 className="text-[14px] sm:text-[15px] font-[400] text-[#00000081] tracking-wider">
                {item.title}
              </h3>

              <span className="text-[13px] sm:text-[14px] font-[800] tracking-wider capitalize mt-1 block">
                PKR {item.price}
              </span>

              <p className="text-[12px] text-[#000000d3] tracking-wider mt-1">
                Quantity: {item.quantity}
              </p>
            </div>

            {/* Remove */}
            <button
              onClick={() =>
                removeFromCart(item.id, item.section, item.type)
              }
              className="text-[12px] sm:text-[13px] underline tracking-wider mt-3 text-left"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Forthsecond;
