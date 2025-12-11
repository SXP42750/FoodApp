// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaMoneyBillWave, FaCreditCard, FaUniversity, FaCheckCircle } from "react-icons/fa";
 
// export default function PaymentPage() {
//   const [selectedMethod, setSelectedMethod] = useState("");
//   const navigate = useNavigate();
 
//   const handleConfirm = () => {
//     if (!selectedMethod) {
//       alert("Please select a payment method before proceeding!");
//       return;
//     }
 
//     alert(`Payment method selected: ${selectedMethod}`);
//     navigate("/order-success"); // you can create this page next
//   };
 
//   const paymentMethods = [
//     {
//       id: "cod",
//       name: "Cash on Delivery",
//       icon: <FaMoneyBillWave className="text-green-600 text-2xl" />,
//       description: "Pay with cash when your order arrives.",
//     },
//     {
//       id: "card",
//       name: "Credit / Debit Card",
//       icon: <FaCreditCard className="text-blue-500 text-2xl" />,
//       description: "Use your Visa, Mastercard, or RuPay card.",
//     },
//     {
//       id: "upi",
//       name: "UPI / Razorpay / Wallets",
//       icon: <FaUniversity className="text-purple-600 text-2xl" />,
//       description: "Pay using Google Pay, PhonePe, or Razorpay.",
//     },
//   ];
 
//   return (
//     <div className="max-w-2xl mx-auto p-6">
//       <h1 className="text-3xl font-bold mb-6 text-center">Select Payment Method</h1>
 
//       <div className="space-y-4">
//         {paymentMethods.map((method) => (
//           <div
//             key={method.id}
//             onClick={() => setSelectedMethod(method.name)}
//             className={`flex items-center justify-between border p-4 rounded-xl cursor-pointer transition ${
//               selectedMethod === method.name ? "border-green-600 bg-green-50" : "border-gray-300"
//             }`}
//           >
//             <div className="flex items-center gap-4">
//               {method.icon}
//               <div>
//                 <h2 className="font-semibold">{method.name}</h2>
//                 <p className="text-sm text-gray-600">{method.description}</p>
//               </div>
//             </div>
 
//             {selectedMethod === method.name && (
//               <FaCheckCircle className="text-green-600 text-xl" />
//             )}
//           </div>
//         ))}
//       </div>
 
//       <button
//         onClick={handleConfirm}
//         className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
//       >
//         Confirm & Place Order
//       </button>
//     </div>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export default function PaymentPage() {
  const [selectedOption, setSelectedOption] = useState("paytm");
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      navigate("/order-success");
    }, 2000);
  };

  const paymentOptions = [
    {
      id: "paytm",
      name: "Paytm",
      color: "bg-[#002970]",
      icon: "https://upload.wikimedia.org/wikipedia/commons/5/55/Paytm_logo.png",
    },
    {
      id: "gpay",
      name: "Google Pay",
      color: "bg-[#4285F4]",
      icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Google_Pay_Logo.svg/512px-Google_Pay_Logo.svg.png",
    },
    {
      id: "phonepe",
      name: "PhonePe",
      color: "bg-[#5F259F]",
      icon: "https://upload.wikimedia.org/wikipedia/commons/6/6c/PhonePe_Logo.svg",
    },
    {
      id: "cod",
      name: "Cash on Delivery",
      color: "bg-gray-700",
      icon: "https://cdn-icons-png.flaticon.com/512/4230/4230613.png",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10 px-6">
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-3xl p-8">
        <h2 className="text-3xl font-bold text-center mb-8">Select Payment Method</h2>

        {/* Payment Options */}
        <div className="space-y-4">
          {paymentOptions.map((option) => (
            <div
              key={option.id}
              className={`flex items-center justify-between border rounded-xl p-4 cursor-pointer transition hover:shadow-md ${
                selectedOption === option.id ? "border-orange-500 ring-2 ring-orange-300" : "border-gray-200"
              }`}
              onClick={() => setSelectedOption(option.id)}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${option.color}`}
                >
                  <img src={option.icon} alt={option.name} className="w-8 h-8 object-contain bg-transparent" />
                </div>
                <div>
                  <p className="font-semibold text-lg">{option.name}</p>
                  {option.id !== "cod" ? (
                    <p className="text-gray-500 text-sm">Pay securely using your {option.name} wallet</p>
                  ) : (
                    <p className="text-gray-500 text-sm">Pay when your order is delivered</p>
                  )}
                </div>
              </div>

              {selectedOption === option.id && (
                <CheckCircle className="text-green-500 w-6 h-6" />
              )}
            </div>
          ))}
        </div>

        {/* Mock Card/UPI Input */}
        {selectedOption !== "cod" && (
          <div className="mt-6">
            <p className="font-semibold mb-2">Enter UPI ID or Mobile Number</p>
            <input
              type="text"
              placeholder="example@upi or 9876543210"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-orange-400 outline-none"
            />
          </div>
        )}

        {/* Payment Button */}
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className={`mt-8 w-full py-3 rounded-lg text-white font-semibold transition ${
            isProcessing
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-orange-500 hover:bg-orange-600"
          }`}
        >
          {isProcessing
            ? "Processing Payment..."
            : selectedOption === "cod"
            ? "Confirm Order"
            : `Pay with ${paymentOptions.find((opt) => opt.id === selectedOption)?.name}`}
        </button>

        {/* Security Note */}
        <p className="text-center text-gray-400 text-sm mt-4">
           Secure payment powered by trusted gateways
        </p>
      </div>
    </div>
  );
}

 