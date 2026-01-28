import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ProductContext from "../Context/ProductContext";

function Secondrightitem({ section, type }) {


  const navigate = useNavigate();
  const { saveProduct } = useContext(ProductContext);

  const [products, setProducts] = useState([]);

  // 🔹 FETCH PRODUCTS FROM BACKEND
  useEffect(() => {
    if (!section || !type) return;

    axios
      .get(`http://localhost:5000/api/products/${section}/${type}`)
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log("Fetch products error:", err);
      })
  }, [section, type]);

 

  // 🔹 MOVE TO CART / DETAIL
  const GotoMove = (item) => {
    saveProduct(item);
    navigate("/AddCart", { state: item });
  };



  return (
    <div className="grid w-full grid-cols-1 gap-10 p-2 md:p-6 md:grid-cols-2">
      {products.map((item) => (
        <div
          key={item._id}
          onClick={() => GotoMove(item)}
          className="relative cursor-pointer group"
        >
          {/* ❤️ ICON */}
          <div className="absolute top-[10px] left-[20px] z-10 h-[35px] w-[35px] rounded-full bg-white flex items-center justify-center text-[25px] text-[#000000a8]">
            <i className="ri-poker-hearts-line"></i>
          </div>

          {/* IMAGE HOVER */}
          <div className="relative overflow-hidden group">
            <img
              src={item.img1}
              className="w-full h-[600px] object-cover object-top transition-opacity duration-300 opacity-100 group-hover:opacity-0"
            />

            {item.img2 && (
              <img
                src={item.img2}
                className="absolute inset-0 w-full h-[600px] object-cover object-top transition-opacity duration-300 opacity-0 group-hover:opacity-100"
              />
            )}

            {/* ➕ ICON */}
            <div className="absolute right-[15px] bottom-[-40px] h-[40px] w-[40px] bg-white rounded-sm flex items-center justify-center transition-all group-hover:bottom-[20px]">
              <i className="ri-add-line text-black text-[20px]"></i>
            </div>
          </div>

          {/* TEXT */}
          <div className="mt-4 text-center">
            <h3 className="tracking-wider text-[16px] text-gray-600">
              {item.title}
            </h3>
            <p className="font-semibold text-[#ff6d85]">
              Rs {item.price}
            </p>
            <span className="text-[14px] tracking-wider">WINTER</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Secondrightitem;

