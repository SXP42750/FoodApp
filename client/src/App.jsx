// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import FoodDelivery from "./pages/FoodDelivery";
// import CartPage from "./pages/CartPage";
// import CheckoutPage from "./pages/Checkout";
// import PaymentPage from "./pages/Payment";
// import OrderSuccess from "./pages/OrderSuccess";
// import LoginPage from "./pages/LoginPage";
// import SignUp from "./pages/SignUpPage";
// import AccountPage from "./pages/AccountPage";



// function App() {
//   const [cartItems, setCartItems] = useState([]);

//   return (
    
//     <Router>
//       <Routes>
//         <Route
//           path="/"
//           element={<FoodDelivery cartItems={cartItems} setCartItems={setCartItems} />}
//         />
//         <Route
//           path="/cart"
//           element={<CartPage cartItems={cartItems} setCartItems={setCartItems} />}
//         />
//         <Route
//           path="/checkout"
//           element={<CheckoutPage cartItems={cartItems} setCartItems={setCartItems} />}
//         />
//         <Route path="/payment" element={<PaymentPage />} />
//         <Route path="/order-success" element={<OrderSuccess />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/signup" element={<SignUp />} />
//         <Route path="/account" element={<AccountPage />} />
//       </Routes>
//     </Router>
    
//   );
// }

// export default App;


import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import FoodDelivery from "./pages/FoodDelivery";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/Checkout";
import PaymentPage from "./pages/Payment";
import OrderSuccess from "./pages/OrderSuccess";
import LoginPage from "./pages/LoginPage";
import SignUp from "./pages/SignUpPage";
import AccountPage from "./pages/AccountPage";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [orderHistory, setOrderHistory] = useState(() => {
    const saved = localStorage.getItem("orderHistory");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
  }, [orderHistory]);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<FoodDelivery cartItems={cartItems} setCartItems={setCartItems} />}
        />
        <Route
          path="/cart"
          element={<CartPage cartItems={cartItems} setCartItems={setCartItems} />}
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cartItems={cartItems}
              setCartItems={setCartItems}
              setOrderHistory={setOrderHistory}
            />
          }
        />
        <Route
          path="/payment"
          element={
            <PaymentPage
              cartItems={cartItems}
              setCartItems={setCartItems}
              setOrderHistory={setOrderHistory}
            />
          }
        />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/account"
          element={<AccountPage orderHistory={orderHistory} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
