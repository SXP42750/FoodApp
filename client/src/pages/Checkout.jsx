import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function CheckoutPage() {
  const { cartItems, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  const [payment, setPayment] = useState("cod");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const deliveryFee = totalAmount > 0 ? 5 : 0;
  const tax = totalAmount > 0 ? totalAmount * 0.05 : 0;
  const grandTotal = totalAmount + deliveryFee + tax;

  const handleOrder = () => {
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all details before placing the order.");
      return;
    }

    // ✅ Save order to localStorage
    const newOrder = {
      id: Date.now(),
      items: cartItems,
      totalAmount: grandTotal.toFixed(2),
      paymentMethod: payment === "cod" ? "Cash on Delivery" : "Card / UPI",
      date: new Date().toLocaleString(),
      address: form.address,
      customerName: form.name,
    };

    const existingOrders = JSON.parse(localStorage.getItem("orderHistory")) || [];
    localStorage.setItem("orderHistory", JSON.stringify([newOrder, ...existingOrders]));

    setShowPopup(true);
  };

  const handleClosePopup = () => {
    clearCart();
    setShowPopup(false);
    navigate("/account");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-10 text-gray-800">Checkout 🛍️</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full max-w-5xl">
        {/* Left: Shipping Details */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <h3 className="text-xl font-bold mb-6 text-gray-800">Shipping Details</h3>

          <div className="flex flex-col gap-5">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-orange-400 outline-none"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-orange-400 outline-none"
            />
            <textarea
              name="address"
              placeholder="Address"
              rows="3"
              value={form.address}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-orange-400 outline-none"
            ></textarea>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold text-gray-700 mb-2">Payment</h4>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-gray-700">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={payment === "cod"}
                  onChange={(e) => setPayment(e.target.value)}
                />
                Cash on Delivery
              </label>

              <label className="flex items-center gap-2 text-gray-700">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={payment === "card"}
                  onChange={(e) => setPayment(e.target.value)}
                />
                Card / UPI (mock)
              </label>
            </div>
          </div>

          <button
            onClick={handleOrder}
            className="mt-8 w-full py-3 bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold rounded-full hover:from-orange-500 hover:to-red-600 transition"
          >
            Place Order
          </button>
        </div>

        {/* Right: Order Summary */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <h3 className="text-xl font-bold mb-6 text-gray-800">Order Summary</h3>

          {cartItems.length === 0 ? (
            <p className="text-gray-500">No items in cart.</p>
          ) : (
            <>
              <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto">
                {cartItems.map((item) => (
                  <div
                    key={item.idMeal}
                    className="flex justify-between items-center border-b border-gray-100 pb-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.strMealThumb}
                        alt={item.strMeal}
                        className="w-14 h-14 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium text-gray-800">{item.strMeal}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-gray-700">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-gray-200 pt-4 text-gray-700 text-sm">
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Taxes (5%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-3">
                  <span>Total</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Popup confirmation */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-3xl shadow-2xl p-8 w-[90%] max-w-md text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <div className="flex justify-center mb-4">
                <CheckCircle2 className="text-green-500 w-16 h-16" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Order Confirmed! 🎉
              </h3>
              <p className="text-gray-600 mb-4">
                Thanks {form.name}! Your order will be delivered soon.
              </p>

              <div className="text-left text-gray-700 bg-gray-50 rounded-xl p-4 mb-4">
                <p>
                  <span className="font-semibold">Payment:</span>{" "}
                  {payment === "cod" ? "Cash on Delivery" : "Card / UPI"}
                </p>
                <p>
                  <span className="font-semibold">Total:</span> ₹
                  {grandTotal.toFixed(2)}
                </p>
                <p>
                  <span className="font-semibold">Address:</span> {form.address}
                </p>
              </div>

              <button
                onClick={handleClosePopup}
                className="w-full py-3 bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold rounded-full hover:from-orange-500 hover:to-red-600 transition"
              >
                View My Orders
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
