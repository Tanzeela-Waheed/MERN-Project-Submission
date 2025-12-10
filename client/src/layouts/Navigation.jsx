import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { TbShoppingCart } from "react-icons/tb";
import logo2 from "../img/logo2.png";

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const cart = useSelector((state) => state.cartSlice);
  const cartItems = cart.cartItems || [];

  return (
    <div className="fixed top-0 left-0 w-full bg-gradient-to-r from-[#4B2E05]/90 via-[#6F4E37]/90 to-[#4B2E05]/90 backdrop-blur-md shadow-lg border-b border-[#A67B5B]/50 z-50">

        {/* TOP BAR */}
        <div className="flex items-center justify-between px-6">

        {/* LOGO */}
          <div className="w-32 h-28 flex items-center justify-center relative">
            <img
              src={logo2}
              alt="Tanzeela"
              className="object-contain w-[220%] h-[220%] rounded-full animated-logo relative z-10"
            />
          </div>

        {/* MOBILE BUTTON */}
        <button
          className="text-white text-3xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6 text-white font-semibold">

          <NavLink to="/" className="hover:text-[#D4B07A]  font-[Poppins] text-2xl tracking-wide">Welcome</NavLink>
          <NavLink to="/stories" className="hover:text-[#D4B07A] text-2xl font-[Poppins]">Stories</NavLink>
          <NavLink to="/journey" className="hover:text-[#D4B07A] text-2xl font-[Poppins]">Culinary Journey</NavLink>
          <NavLink to="/gallery" className="hover:text-[#D4B07A] text-2xl font-[Poppins]">Gallery</NavLink>
          <NavLink to="/findus" className="hover:text-[#D4B07A] text-2xl font-[Poppins]">Find Us</NavLink>
          <NavLink to="/login" className="hover:text-[#D4B07A] text-2xl font-[Poppins]">Login</NavLink>
          <NavLink to="/dashboard" className="hover:text-[#D4B07A] text-2xl font-[Poppins]">Dashboard</NavLink>

          {/* CART DESKTOP */}
          <NavLink to="/cart" className="relative hover:text-[#D4B07A]  ">
            <TbShoppingCart size="30px" />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 w-6 h-6 flex items-center justify-center text-white text-sm font-bold rounded-full">
                {cartItems.length}
              </span>
            )}
          </NavLink>

        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-3 px-6 pb-4 bg-[#6F4E37] text-white">

          <NavLink to="/" onClick={() => setMenuOpen(false)} className="text-lg">Welcome</NavLink>
          <NavLink to="/stories" onClick={() => setMenuOpen(false)} className="text-lg">Stories</NavLink>
          <NavLink to="/journey" onClick={() => setMenuOpen(false)} className="text-lg">Culinary Journey</NavLink>
          <NavLink to="/gallery" onClick={() => setMenuOpen(false)} className="text-lg">Gallery</NavLink>
          <NavLink to="/findus" onClick={() => setMenuOpen(false)} className="text-lg">Find Us</NavLink>
          <NavLink to="/login" onClick={() => setMenuOpen(false)} className="text-lg">Login</NavLink>
          <NavLink to="/dashboard" onClick={() => setMenuOpen(false)} className="text-lg">Dashboard</NavLink>

          {/* CART MOBILE */}
          <NavLink to="/cart" onClick={() => setMenuOpen(false)} className="flex gap-2 items-center text-lg relative">
            <TbShoppingCart size="26px" />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 w-6 h-6 flex items-center justify-center text-white text-sm font-bold rounded-full">
                {cartItems.length}
              </span>
            )}
          </NavLink>

        </div>
      )}
    </div>
  );
};

export default Navigation;
