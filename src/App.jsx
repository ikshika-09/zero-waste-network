import React from "react";
// Correctly includes 'Link'
import { Routes, Route, Link } from "react-router-dom";

// Import Components (assuming standard paths)
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Container from "./components/Container.jsx"; // Often useful

// Import Pages (assuming standard paths)
import HomePage from "./pages/HomePage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import PickupBill from "./pages/PickupBill.jsx";
import Bills from "./pages/Bills.jsx";
import BillDetail from "./pages/BillDetail.jsx";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmation from "./pages/OrderConfirmation";

import { Toaster } from "react-hot-toast";

function App() {
  return (
    // Ensures footer stays at bottom even on short pages
    <div className="flex flex-col min-h-screen bg-dark">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1f2937", // dark background
            color: "#fff",
          },
          success: {
            iconTheme: {
              primary: "#10b981", // green
              secondary: "#fff",
            },
          },
        }}
      />
      <Navbar />
      {/* Main content area that grows */}
      <main className="flex-grow">
        {/* Optional: Wrap routes in Container if consistent padding/max-width is desired */}
        {/* <Container> */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/pickup-bill" element={<PickupBill />} />
          <Route path="/bills" element={<Bills />} />
          <Route path="/bills/:id" element={<BillDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route
            path="/order-confirmation/:orderId"
            element={<OrderConfirmation />}
          />

          {/* Simple 404 fallback */}
          <Route
            path="*"
            element={
              <Container>
                {" "}
                {/* Add Container for consistent spacing */}
                <div className="text-center py-20 flex flex-col items-center">
                  <h1 className="text-4xl text-white font-bold mb-4">404</h1>
                  <p className="text-xl text-light-medium mb-6">
                    Oops! Page Not Found.
                  </p>
                  <p className="text-light-dark mb-8 max-w-md">
                    The page you are looking for might have been removed, had
                    its name changed, or is temporarily unavailable.
                  </p>
                  {/* Uses Link component */}
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white font-semibold py-2 px-5 rounded transition-colors duration-200 shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
                  >
                    Go Back Home
                  </Link>
                </div>
              </Container>
            }
          />
        </Routes>
        {/* </Container> */}
      </main>
      <Footer />
    </div>
  );
}

export default App;
