import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import {
  FaUserCircle,
  FaMapMarkerAlt,
  FaEdit,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

export default function AccountPage() {
  const { cartItems } = useCart();
  const [user, setUser] = useState({
    name: "Sai Kaushik",
    email: "saikaushikpeesari71@gmail.com",
    phone: "+91 98765 43210",
    address: "Hyderabad, Telangana, India",
  });

  const [orderHistory, setOrderHistory] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  // Load past orders
  useEffect(() => {
    const savedOrders = localStorage.getItem("orderHistory");
    if (savedOrders) setOrderHistory(JSON.parse(savedOrders));
  }, []);

  const handleEditClick = () => {
    setEditedUser(user);
    setIsEditing(true);
  };

  const handleSave = () => {
    setUser(editedUser);
    setIsEditing(false);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-10 px-4 flex flex-col items-center">
        <div className="w-full max-w-5xl space-y-10">
          {/* --- Profile Section --- */}
          <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 border border-orange-100 hover:shadow-xl transition">
            <FaUserCircle className="text-gray-400 text-8xl" />
            <div className="flex-1 text-center md:text-left space-y-1">
              <h2 className="text-3xl font-bold text-gray-800">{user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-gray-600">{user.phone}</p>
              <p className="flex items-center justify-center md:justify-start gap-2 text-gray-600">
                <FaMapMarkerAlt className="text-orange-400" /> {user.address}
              </p>
            </div>
            <button
              onClick={handleEditClick}
              className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-5 py-2 rounded-full font-semibold flex items-center gap-2 hover:scale-105 transition"
            >
              <FaEdit /> Edit
            </button>
          </div>

          {/* --- Ongoing Orders --- */}
          <div className="bg-white rounded-3xl shadow-lg p-6 border border-orange-100 hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FaClock className="text-orange-400" /> Ongoing Orders
            </h3>
            {cartItems.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {cartItems.map((item) => (
                  <div
                    key={item.idMeal}
                    className="flex flex-col sm:flex-row items-center sm:items-start justify-between border border-gray-100 rounded-2xl p-4 hover:shadow-md transition"
                  >
                    <img
                      src={item.strMealThumb}
                      alt={item.strMeal}
                      className="w-20 h-20 rounded-lg object-cover mb-3 sm:mb-0"
                    />
                    <div className="flex-1 sm:ml-4 text-center sm:text-left">
                      <p className="font-semibold text-gray-800">
                        {item.strMeal}
                      </p>
                      <p className="text-gray-500 text-sm">
                        Quantity: {item.quantity}
                      </p>
                      <p className="text-orange-500 text-sm mt-1 flex items-center gap-2 justify-center sm:justify-start">
                        <FaClock /> Preparing • 20 min left
                      </p>
                    </div>
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full mt-2 sm:mt-0">
                      In Progress
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center">No ongoing orders.</p>
            )}
          </div>

          {/* --- Order History --- */}
          <div className="bg-white rounded-3xl shadow-lg p-6 border border-orange-100 hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FaCheckCircle className="text-green-400" /> Order History
            </h3>

            {orderHistory.length > 0 ? (
              <div className="grid gap-6">
                {orderHistory.map((order, index) => (
                  <motion.div
                    key={index}
                    className="border border-gray-100 rounded-2xl p-5 hover:shadow-md transition bg-gradient-to-br from-white to-orange-50"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-semibold text-lg text-gray-800">
                        Order #{order.id.toString().slice(-5)}
                      </h4>
                      <span className="text-sm text-green-600 flex items-center gap-1">
                        <FaCheckCircle /> Delivered
                      </span>
                    </div>

                    <div className="flex flex-col gap-4">
                      {order.items.map((item) => (
                        <div
                          key={item.idMeal}
                          className="flex items-center justify-between border-b border-gray-100 pb-3"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={item.strMealThumb}
                              alt={item.strMeal}
                              className="w-14 h-14 rounded-lg object-cover"
                            />
                            <div>
                              <p className="font-medium text-gray-800">
                                {item.strMeal}
                              </p>
                              <p className="text-sm text-gray-500">
                                Qty: {item.quantity}
                              </p>
                            </div>
                          </div>
                          <span className="font-semibold text-gray-700">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 text-gray-600 text-sm">
                      <p>
                        <span className="font-semibold">Total:</span> ₹
                        {order.totalAmount}
                      </p>
                      <p>
                        <span className="font-semibold">Payment:</span>{" "}
                        {order.paymentMethod}
                      </p>
                      <p>
                        <span className="font-semibold">Address:</span>{" "}
                        {order.address}
                      </p>
                      <p className="text-gray-400 mt-1">{order.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center">No past orders yet.</p>
            )}
          </div>
        </div>

        {/* --- Edit Profile Modal --- */}
        {isEditing && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl w-11/12 max-w-md p-6 space-y-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Edit Profile
              </h2>
              {["name", "email", "phone", "address"].map((field) => (
                <div key={field}>
                  <label className="block text-gray-600 text-sm capitalize mb-1">
                    {field}
                  </label>
                  <input
                    type="text"
                    value={editedUser[field]}
                    onChange={(e) =>
                      setEditedUser({ ...editedUser, [field]: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                  />
                </div>
              ))}
              <div className="flex justify-end gap-3 pt-3">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold hover:scale-105 transition"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
