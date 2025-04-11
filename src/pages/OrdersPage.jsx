import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// Use appropriate icons
import { FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const OrdersPage = () => {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  const purchasedProduct = location.state?.product; // Get product info if passed

  if (!isLoggedIn) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center p-6 bg-dark animate-fade-in">
        <div className="text-center p-8 max-w-md mx-auto bg-dark-light rounded-lg shadow-lg border-t-4 border-red-600">
          <FaExclamationTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-white mb-3">
            Access Denied
          </h2>
          <p className="text-light-medium mb-6">
            Please log in to view your orders.
          </p>
          <Link
            to="/login"
            state={{ from: location }}
            className="inline-block bg-primary hover:bg-primary-hover text-white font-semibold py-2 px-5 rounded transition-colors duration-200 shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-light"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  // If logged in:
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center p-6 bg-dark animate-fade-in">
      <div className="text-center p-10 max-w-lg mx-auto bg-dark-light rounded-lg shadow-lg border-t-4 border-primary">
        <FaCheckCircle className="h-16 w-16 text-primary mx-auto mb-5" />
        <h2 className="text-3xl font-bold text-white mb-4">
          Order Placed (Simulated)
        </h2>

        {purchasedProduct && (
          <p className="text-lg text-light mb-3 font-medium">
            You "purchased":{" "}
            <span className="text-primary">{purchasedProduct.name}</span>
          </p>
        )}

        <p className="text-light-medium mb-8">
          This is a frontend-only demonstration. No actual order was processed,
          but thanks for participating!
        </p>

        <div className="space-x-4">
          <Link
            to="/products"
            className="inline-block bg-primary hover:bg-primary-hover text-white font-semibold py-2 px-5 rounded transition-colors duration-200 shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-light"
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="inline-block bg-gray-600 hover:bg-gray-500 text-light hover:text-white font-semibold py-2 px-5 rounded transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;
