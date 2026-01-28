import React, { useState, useContext } from "react";
import ProductContext from "../Context/ProductContext";
import CheckOut from "../Pages/CheckOut";

function CartProductInfo({ info }) {
  const { addToCart, saveProduct } = useContext(ProductContext);
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);

  if (!info) return null;

  // ✅ Quantity handlers
  const increment = () => quantity < 5 && setQuantity((prev) => prev + 1);
  const decrement = () => quantity > 1 && setQuantity((prev) => prev - 1);

  // ✅ Add to cart handler
  const handleAddToCart = () => {
    addToCart(
      {
        id: info.id,
        title: info.title,
        price: info.price,
        image: info.img1,
        type: info.link,
        section: info.section,
      },
      quantity
    );
    saveProduct(info); // save selected product for other components
    setOpen(true);
       // open checkout modal
  };

  const details = [
    { icon: "fa-box", title: "Product Details" },
    { icon: "fa-basket-shopping", title: "Delivery" },
    { icon: "fa-cash-register", title: "Returns and Exchange" },
    { icon: "fa-cloud", title: "Care Instructions" },
  ];

  const sizes = ["XS", "S", "M", "L", "XL"];

  return (
    <div className="min-h-[100vh] w-[100%] lg:w-[30%] py-6 lg:sticky lg:top-20">
      {/* Product Title & Price */}
      <h2 className="text-[18px] text-[#a8a8ac] tracking-wide mb-2">{info.title}</h2>
      <span className="text-[15px] font-bold uppercase">PKR {info.price}</span>
      <h1 className="text-[15px] tracking-widest text-[#808080] mt-2 uppercase">{info.link}</h1>
      <hr className="my-4" />

      {/* Type */}
      <div className="mt-6">
        <h1 className="mb-1 text-[16px] text-gray-500 uppercase">Type:</h1>
        <button className="px-4 py-1 mr-4 text-gray-600 border border-black">Stitched</button>
        <button className="px-4 py-1 text-gray-600 border border-gray-400">Unstitched</button>
      </div>

      {/* Sizes */}
      <div className="flex gap-2 mt-5">
        {sizes.map((size) => (
          <button key={size} className="px-3 py-1 uppercase border border-gray-400">{size}</button>
        ))}
      </div>

      {/* Quantity */}
      <div className="flex justify-evenly items-center w-[120px] h-[45px] mt-8 border border-gray-400">
        <button onClick={decrement}><i className="ri-subtract-line"></i></button>
        <span>{quantity}</span>
        <button onClick={increment}><i className="ri-add-line"></i></button>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className="uppercase w-full h-[50px] bg-black text-white mt-6 mb-4"
      >
        ADD TO CART
      </button>

      {/* Product Details Sections */}
      {details.map((item, index) => (
        <div key={index} className="w-full flex justify-between py-5 border-b border-[#0000009d]">
          <h1 className="text-[17px] flex items-center gap-2">
            <i className={`fa-solid ${item.icon}`}></i>
            {item.title}
          </h1>
          <i className="ri-add-line"></i>
        </div>
      ))}

      {/* Checkout Modal */}
      {open && <CheckOut hide={() => setOpen(false)} />}
    </div>
  );
}

export default CartProductInfo;
