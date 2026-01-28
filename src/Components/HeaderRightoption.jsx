import React, { useState } from "react";
import DigitalIcons from "./DigitalIcons";
import { useNavigate } from "react-router-dom";
import CheckOut from "../Pages/CheckOut";

const HeaderRightoption = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
      {/* Desktop only */}
      <DigitalIcons hidden="hidden lg:flex" />

      {/* User (always visible) */}
      <i
        onClick={() => navigate("/signup")}
        className="fa-regular fa-user text-[18px] sm:text-[20px] text-black cursor-pointer"
      ></i>

      {/* Search (hide on very small screens if you want) */}
      <i className="ri-search-line hidden sm:block text-[18px] sm:text-[20px] text-black cursor-pointer"></i>

      {/* Cart */}
      <i
        onClick={() => setOpen(true)}
        className="ri-shopping-cart-line text-[20px] sm:text-[22px] text-black cursor-pointer"
      ></i>

      {/* Wishlist (tablet & desktop) */}
      <i
        onClick={() => navigate("/login")}
        className="fa-regular fa-heart hidden md:block text-[18px] sm:text-[20px] text-black cursor-pointer"
      ></i>

      {/* Cart Drawer */}
      {open && <CheckOut hide={() => setOpen(false)} />}
    </div>
  );
};

export default HeaderRightoption;
