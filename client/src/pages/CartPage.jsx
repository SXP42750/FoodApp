// import React from "react";
// import { FaTimes } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";

// export default function CartPage() {
//   const { cartItems, removeFromCart, totalAmount, clearCart } = useCart();
//   const navigate = useNavigate();

//   if (cartItems.length === 0) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
//         <h2 className="text-2xl font-semibold mb-4">Your Cart is Empty 😕</h2>
//         <button
//           onClick={() => navigate("/")}
//           className="px-6 py-3 bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-full font-semibold hover:from-orange-500 hover:to-red-600 transition"
//         >
//           Go Back to Menu
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-6">
//       <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
//         Your Cart 🛒
//       </h2>

//       <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-3xl p-6">
//         <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto">
//           {cartItems.map((item) => (
//             <div
//               key={item.idMeal}
//               className="flex justify-between items-center border-b pb-3"
//             >
//               <div className="flex items-center gap-4">
//                 <img
//                   src={item.strMealThumb}
//                   alt={item.strMeal}
//                   className="w-16 h-16 rounded-lg object-cover"
//                 />
//                 <div>
//                   <p className="font-semibold text-gray-800">{item.strMeal}</p>
//                   <p className="text-sm text-gray-500">
//                     Qty: {item.quantity} × ${item.price}
//                   </p>
//                 </div>
//               </div>
//               <button
//                 onClick={() => removeFromCart(item.idMeal)}
//                 className="text-red-500 hover:text-red-600"
//               >
//                 <FaTimes />
//               </button>
//             </div>
//           ))}
//         </div>

//         <div className="mt-6 flex justify-between font-semibold text-lg text-gray-800">
//           <span>Total</span>
//           <span>${totalAmount.toFixed(2)}</span>
//         </div>

//         <button
//           className="w-full mt-6 py-3 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold hover:from-orange-500 hover:to-red-600 transition"
//           onClick={() => {
//             alert("Order placed successfully! 🎉");
//             clearCart();
//           }}
//         >
//           Checkout
//         </button>
//       </div>
//     </div>
//   );
// }

// import React from "react";
// import { FaTimes, FaShoppingCart } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";

// export default function CartPage() {
//   const { cartItems, removeFromCart, totalAmount, clearCart } = useCart();
//   const navigate = useNavigate();

//   // 🛍 Empty cart state
//   if (cartItems.length === 0) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
//         <FaShoppingCart className="text-5xl text-gray-400 mb-4" />
//         <h2 className="text-2xl font-semibold mb-4 text-gray-700">
//           Your Cart is Empty 😕
//         </h2>
//         <button
//           onClick={() => navigate("/")}
//           className="px-6 py-3 bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-full font-semibold hover:from-orange-500 hover:to-red-600 transition"
//         >
//           Go Back to Menu
//         </button>
//       </div>
//     );
//   }

//   // ✅ When cart has items
//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-6">
//       <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
//         Your Cart 🛒
//       </h2>

//       <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-3xl p-8 border border-gray-100">
//         <div className="flex flex-col gap-5 max-h-[60vh] overflow-y-auto">
//           {cartItems.map((item) => (
//             <div
//               key={item.idMeal}
//               className="flex justify-between items-center border-b border-gray-200 pb-4"
//             >
//               <div className="flex items-center gap-4">
//                 <img
//                   src={item.strMealThumb}
//                   alt={item.strMeal}
//                   className="w-20 h-20 rounded-lg object-cover"
//                 />
//                 <div>
//                   <p className="font-semibold text-gray-800">{item.strMeal}</p>
//                   <p className="text-sm text-gray-500">
//                     Qty: {item.quantity} × ₹{item.price}
//                   </p>
//                 </div>
//               </div>

//               <button
//                 onClick={() => removeFromCart(item.idMeal)}
//                 className="text-red-500 hover:text-red-600 transition"
//                 title="Remove item"
//               >
//                 <FaTimes size={18} />
//               </button>
//             </div>
//           ))}
//         </div>

//         {/* Summary */}
//         <div className="mt-6 flex justify-between items-center text-gray-800 font-semibold text-lg">
//           <span>Total</span>
//           <span>₹{totalAmount.toFixed(2)}</span>
//         </div>

//         {/* Buttons */}
//         <div className="mt-8 flex flex-col sm:flex-row gap-4">
//           <button
//             onClick={() => navigate("/checkout")}
//             className="flex-1 py-3 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold hover:from-orange-500 hover:to-red-600 transition"
//           >
//             Proceed to Checkout
//           </button>

//           <button
//             onClick={clearCart}
//             className="flex-1 py-3 rounded-full bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
//           >
//             Clear Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import React from "react";
import { FaTimes, FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cartItems, removeFromCart, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-orange-50 to-white px-6">
        <FaShoppingCart className="text-6xl text-gray-400 mb-4" />
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Your Cart is Empty 😕
        </h2>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-full font-semibold hover:from-orange-500 hover:to-red-600 transition"
        >
          Go Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-10 px-4">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
        Your Cart 🛒
      </h2>

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-orange-100 hover:shadow-2xl transition">
        <div className="flex flex-col gap-6 max-h-[60vh] overflow-y-auto scrollbar-thin scrollbar-thumb-orange-300 scrollbar-track-gray-100 pr-2">
          {cartItems.map((item) => (
            <div
              key={item.idMeal}
              className="flex justify-between items-center border-b border-gray-100 pb-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.strMealThumb}
                  alt={item.strMeal}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-800 text-lg">
                    {item.strMeal}
                  </p>
                  <p className="text-sm text-gray-500">
                    Qty: {item.quantity} × ₹{item.price}
                  </p>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item.idMeal)}
                className="text-red-500 hover:text-red-600 transition"
              >
                <FaTimes size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 border-t border-gray-200 pt-4 flex justify-between items-center text-gray-800 font-semibold text-lg">
          <span>Total</span>
          <span>₹{totalAmount.toFixed(2)}</span>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate("/checkout")}
            className="flex-1 py-3 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold hover:from-orange-500 hover:to-red-600 transition"
          >
            Proceed to Checkout
          </button>

          <button
            onClick={clearCart}
            className="flex-1 py-3 rounded-full bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}
