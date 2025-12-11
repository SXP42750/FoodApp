import React, { useState } from "react";
import { useCart } from "../context/CartContext";

const RestaurantCard = ({ meal }) => {
  const { addToCart } = useCart();
  const [rating] = useState(() => (Math.random() * 2 + 3).toFixed(1)); // 3.0 - 5.0
  const [price] = useState(() => Math.floor(Math.random() * 300 + 120)); // ₹120 - ₹420
  const [showPopup, setShowPopup] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Open popup
  const handleOrderClick = () => setShowPopup(true);

  // Confirm adding to cart
  const handleAddToCart = () => {
    addToCart({
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
      price: price,
      quantity,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
    setShowPopup(false);
    setQuantity(1);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-transform transform hover:scale-105 p-4 flex flex-col justify-between">
      {/* Image */}
      <div className="relative">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="rounded-xl w-full h-48 object-cover"
        />
        <span className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-md text-gray-800 text-xs px-2 py-1 rounded-md shadow-sm">
          ⭐ {rating}
        </span>
      </div>

      {/* Content */}
      <div className="mt-3 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
            {meal.strMeal}
          </h3>
          <p className="text-md text-gray-600 mt-1 font-medium">
            ₹{price}
          </p>
        </div>

        <button
          onClick={handleOrderClick}
          className={`mt-3 w-full py-2 rounded-full font-semibold text-white transition-all ${
            added
              ? "bg-green-500"
              : "bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600"
          }`}
        >
          {added ? "Added ✓" : "Order Now"}
        </button>
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="rounded-xl w-full h-40 object-cover mb-3"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
              {meal.strMeal}
            </h3>
            <p className="text-center text-gray-600 mb-3">
              Price: <span className="font-bold text-gray-800">₹{price}</span>
            </p>

            {/* Quantity Selector */}
            <div className="flex items-center justify-center mb-4">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2 bg-gray-200 text-lg rounded-l-lg hover:bg-gray-300"
              >
                -
              </button>
              <span className="px-6 py-2 bg-white border text-lg font-semibold">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2 bg-gray-200 text-lg rounded-r-lg hover:bg-gray-300"
              >
                +
              </button>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 justify-between">
              <button
                onClick={() => setShowPopup(false)}
                className="flex-1 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAddToCart}
                className="flex-1 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantCard;
