import React, { useContext } from "react";
import ProductContext from "../Context/ProductContext";
import { useNavigate } from "react-router-dom";

const ViewProducts = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart } = useContext(ProductContext);

  const totalPrice = JSON.parse(localStorage.getItem("totalPrice"));

  return (
    <div className="min-h-screen w-full mt-[120px] px-4 sm:px-6">
      {/* Heading */}
      <div className="mb-10 text-center">
        <h1 className="text-[28px] sm:text-[40px] tracking-wider uppercase">
          Cart
        </h1>
        <h3 className="text-[14px] sm:text-[16px] tracking-wider text-gray-500">
          You are eligible for free shipping.
        </h3>
      </div>

      {/* Desktop Headings */}
      <div className="justify-between hidden w-full max-w-6xl py-3 mx-auto border-b md:flex">
        <h1 className="w-[50%] font-semibold">PRODUCT</h1>
        <h1 className="w-[20%] text-center font-semibold">QUANTITY</h1>
        <h1 className="w-[20%] text-right font-semibold">TOTAL</h1>
      </div>

      {/* Cart Items */}
      <div className="max-w-6xl mx-auto ">
        {cart.map((product) => (
          <div
            key={product.id}
            className="flex flex-col justify-between gap-4 py-6 border-b md:flex-row md:gap-0"
          >
            {/* Product Info */}
            <div className="flex gap-4 md:w-[50%]">
              <div className="h-[140px] w-[110px] sm:h-[160px] sm:w-[130px] bg-gray-100 rounded">
                <img
                  src={product.image}
                  alt={product.title}
                  className="object-cover object-top w-full h-full rounded"
                />
              </div>

              <div className="flex flex-col justify-between">
                <p className="text-[12px] sm:text-[14px] text-gray-500 tracking-widest uppercase">
                  {product.type}
                </p>

                <h1 className="text-[14px] sm:text-[16px] font-semibold tracking-wider">
                  {product.title}
                </h1>

                <p className="text-[14px] sm:text-[15px]">
                  PKR {product.price}
                </p>

                {/* Mobile remove */}
                <button
                  onClick={() =>
                    removeFromCart(
                      product.id,
                      product.section,
                      product.type
                    )
                  }
                  className="text-sm text-left underline md:hidden"
                >
                  Remove
                </button>
              </div>
            </div>

            {/* Quantity */}
            <div className="md:w-[20%] flex justify-start md:justify-center items-center">
              <button className="px-4 py-2 text-sm border rounded">
                Quantity: {product.quantity}
              </button>
               <button
                onClick={() =>
                  removeFromCart(
                    product.id,
                    product.section,
                    product.type
                  )
                }
                className="hidden ml-4 text-sm underline md:block"
              >
                Remove
              </button>
            </div>

            {/* Total */}
            <div className="md:w-[20%] flex justify-between md:justify-end items-center">
              <h1 className="font-semibold">
                PKR {product.price}
              </h1>

              {/* Desktop remove */}
             
            </div>
          </div>
        ))}
      </div>

      {/* Checkout */}
      <div className="flex flex-col items-end max-w-6xl pt-6 mx-auto mt-10 border-t">
        <h1 className="text-[18px] sm:text-[20px] font-bold tracking-wider">
          Total: PKR {totalPrice}
        </h1>

        <p className="text-[14px] text-gray-500 mt-2 mb-4">
          Tax included. Shipping calculated at checkout.
        </p>

        <button
          onClick={() => navigate("/PaymentItem")}
          className="px-6 py-3 text-sm tracking-widest text-white uppercase bg-black mb-7 sm:text-base"
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default ViewProducts;
