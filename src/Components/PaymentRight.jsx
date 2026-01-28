import React, { useContext, useRef, useEffect } from "react";
import ProductContext from "../Context/ProductContext";

const PaymentRight = () => {
  const { cart } = useContext(ProductContext);
  const ref = useRef();

  useEffect(() => {
    ref.current?.focus();
  }, []);

  if (!cart || cart.length === 0) {
    return <p className="p-4 text-gray-500">No product in cart</p>;
  }

  const parsePrice = (price) => parseFloat(price.replace(/,/g, ""));
  const totalPrice = cart.reduce(
    (total, item) => total + parsePrice(item.price) * (item.quantity || 1),
    0
  );

  return (
    <div
      className="
        w-full xl:w-[40%]
        bg-[#F3F3F3]
        px-4 sm:px-6
        py-6
        xl:border-l border-gray-300
        xl:sticky xl:top-0
      "
    >
      {/* Cart items */}
      <div className="flex flex-col gap-3 max-h-[40vh] sm:max-h-[45vh] overflow-y-auto mb-4">
        {cart.map((product, index) => (
          <div
            key={index}
            className="flex items-start justify-between p-3 bg-white rounded-md"
          >
            <div className="flex gap-3">
              <div className="h-[90px] w-[65px] sm:h-[100px] sm:w-[70px] bg-gray-100 rounded">
                <img
                  src={product.image}
                  alt={product.title}
                  className="object-cover w-full h-full rounded"
                />
              </div>

              <div className="flex flex-col">
                <h1 className="text-[14px] sm:text-[15px] font-semibold max-w-[160px] sm:max-w-[180px]">
                  {product.title}
                </h1>
                <p className="text-[12px] text-gray-600">{product.type}</p>
                <p className="text-[12px] text-gray-500">
                  Qty: {product.quantity || 1}
                </p>
              </div>
            </div>

            <h2 className="text-[13px] sm:text-[14px] font-bold">
              Rs {parsePrice(product.price).toLocaleString()}
            </h2>
          </div>
        ))}
      </div>

      {/* Discount */}
      <form className="flex flex-col gap-3 mt-4 sm:flex-row">
        <input
          ref={ref}
          required
          type="text"
          placeholder="Discount code / Gift card"
          className="px-3 text-sm bg-transparent border rounded h-11"
        />
        <button
          type="submit"
          className="px-6 font-semibold text-gray-600 border rounded h-11"
        >
          Apply
        </button>
      </form>

      {/* Totals */}
      <div className="mt-8 space-y-3">
        <div className="flex justify-between text-sm">
          <span>
            Subtotal · {cart.length} {cart.length > 1 ? "items" : "item"}
          </span>
          <span className="font-bold">
            Rs {totalPrice.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span>Shipping</span>
          <span className="font-bold">FREE</span>
        </div>

        <div className="flex justify-between pt-3 border-t">
          <h1 className="text-[18px] sm:text-[22px] font-bold tracking-wider">
            Total
          </h1>
          <p className="text-[18px] sm:text-[22px] font-bold">
            Rs {totalPrice.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentRight;
