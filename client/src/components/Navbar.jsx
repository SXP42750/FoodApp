import React, { useState } from "react";
import { FaMapMarkerAlt, FaSearch, FaTimes, FaShoppingCart } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext"; 

export default function Navbar({ searchQuery, setSearchQuery }) {
  const [location, setLocation] = useState("Hyderabad");
  const [isEditingLocation, setIsEditingLocation] = useState(false);
  const navigate = useNavigate();

  const { cartItems } = useCart();

  // ✅ Calculate total quantity (not just total items)
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="bg-white shadow-md px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-50 transition-all duration-300">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <h1 className="text-2xl font-extrabold text-orange-500 tracking-tight hover:scale-105 transition-transform duration-200">
          FoodBite
        </h1>
      </Link>

      {/* Location & Search */}
      <div className="flex items-center gap-4 flex-1 max-w-2xl mt-2 md:mt-0">
        {/* Location Selector */}
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 shadow-sm cursor-pointer hover:shadow-md transition-all duration-300 bg-white relative"
          onClick={() => setIsEditingLocation(true)}
        >
          <FaMapMarkerAlt className="text-red-500 text-lg md:text-xl" />
          {isEditingLocation ? (
            <>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="outline-none text-gray-700 font-medium"
                autoFocus
              />
              <FaTimes
                className="ml-2 text-gray-400 hover:text-red-500 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditingLocation(false);
                }}
              />
            </>
          ) : (
            <span className="font-medium text-gray-700">{location}</span>
          )}
        </div>

        {/* Search Bar */}
        <div className="flex items-center flex-1 rounded-full px-4 py-2 bg-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
          <FaSearch className="text-gray-400 text-lg md:text-xl" />
          <input
            type="text"
            placeholder="Search for restaurant or dish"
            className="flex-1 ml-3 outline-none bg-transparent text-gray-700 placeholder-gray-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-2 md:mt-0 items-center">
        {/* ✅ Cart Button with Dynamic Quantity Badge */}
        <button
          onClick={() => navigate("/cart")}
          className="relative flex items-center gap-2 px-5 py-2 rounded-full text-white bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 transition duration-300 shadow-lg font-semibold focus:ring-2 focus:ring-orange-300"
        >
          <FaShoppingCart className="text-lg" />
          <span className="hidden sm:inline">Cart</span>

          {/* Animated Badge */}
          {totalQuantity > 0 && (
            <span
              className="absolute -top-2 -right-2 bg-white text-red-500 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-md transform scale-105 transition-all duration-200"
              style={{ animation: "bounce 0.6s ease" }}
            >
              {totalQuantity}
            </span>
          )}
        </button>

        <button
          onClick={() => navigate("/login")}
          className="px-4 py-2 rounded-full font-semibold text-orange-500 border border-orange-500 hover:bg-orange-50 transition duration-300 shadow-sm"
        >
          Login
        </button>

        <button
          onClick={() => navigate("/account")}
          className="px-4 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 transition duration-300 shadow-lg"
        >
          Profile
        </button>
      </div>

      {/* 🔥 Add small bounce animation for badge */}
      <style>
        {`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-3px); }
          }
        `}
      </style>
    </header>
  );
}
