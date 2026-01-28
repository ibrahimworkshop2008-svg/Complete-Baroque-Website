import React, { useState, useEffect } from "react";
import ProductContext from "./ProductContext";

const ProductState = (props) => {

  // 🌍 Country
  const [country, setCountry] = useState("pakistan");

  // 🧾 Selected product (detail view only)
  const [selectedProduct, setSelectedProduct] = useState(() => {
    const saved = localStorage.getItem("selectedProduct");
    return saved ? JSON.parse(saved) : null;
  });

  const saveProduct = (product) => {
    setSelectedProduct(product);
    localStorage.setItem("selectedProduct", JSON.stringify(product));
  };

  // 🛒 Cart
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // ➕ ADD TO CART (BOX-AWARE)
  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) =>
          item._id === product._id &&
          item.section === product.section &&
          item.type === product.type
      );

      // 🔁 Same product + same box → quantity++
      if (existing) {
        return prevCart.map((item) =>
          item._id === product._id &&
          item.section === product.section &&
          item.type === product.type
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      // 🆕 New product OR same product from different box
      return [
        ...prevCart,
        {
          ...product,
          quantity,
          cartKey: `${product._id}-${product.section}-${product.type}`,
        },
      ];
    });
  };

  // ❌ REMOVE (BOX-AWARE)
  const removeFromCart = (_id, section, type) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item._id === _id &&
            item.section === section &&
            item.type === type
          )
      )
    );
  };

  // 💾 Sync cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <ProductContext.Provider
      value={{
        selectedProduct,
        saveProduct,
        cart,
        addToCart,
        removeFromCart,
        country,
        setCountry,
      }}
    >
      {props.children}
    </ProductContext.Provider>
  );
};

export default ProductState;
