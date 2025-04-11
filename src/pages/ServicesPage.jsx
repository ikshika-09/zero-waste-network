import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
// Choose appropriate icons
import {
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

const ServicesPage = () => {
  const [wasteType, setWasteType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");
    if (!isLoggedIn) {
      setFormError("Please login to schedule a pickup.");
      // Optionally navigate: navigate('/login', { state: { from: { pathname: '/services' } } });
      return;
    }
    if (!wasteType || !quantity || !address) {
      setFormError("Please fill in all fields.");
      return;
    }
    console.log("Waste Pickup Request:", { wasteType, quantity, address });
    setSubmitted(true);
    setTimeout(() => {
      // Reset form
      setWasteType("");
      setQuantity("");
      setAddress("");
      setSubmitted(false);
      setFormError("");
    }, 4000);
  };

  const inputStyle =
    "block w-full px-4 py-2 border bg-dark-lighter border-gray-600 rounded-md text-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed";
  const labelStyle = "block text-sm font-medium text-light-medium mb-1";

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div
        className={`p-8 md:p-10 rounded-lg shadow-lg transition-all duration-500 ${
          submitted
            ? "bg-green-900 border-green-500"
            : "bg-dark-light border-dark"
        }`}
      >
        {!submitted ? (
          <>
            <h2 className="text-3xl font-bold text-center text-white mb-8">
              Schedule Waste Pickup
            </h2>

            {/* Login Prompt / Error Area */}
            {!isLoggedIn && (
              <div className="mb-6 p-3 bg-yellow-900 border border-yellow-600 text-yellow-100 rounded-md text-sm flex items-center gap-2">
                <FaExclamationTriangle />
                Please{" "}
                <Link
                  to="/login"
                  state={{ from: { pathname: "/services" } }}
                  className="font-semibold underline hover:text-white"
                >
                  login
                </Link>{" "}
                to use this service.
              </div>
            )}
            {
              formError &&
                !isLoggedIn &&
                null /* Don't show formError if login prompt is shown */
            }
            {formError && isLoggedIn && (
              <div className="mb-6 p-3 bg-red-900 border border-red-600 text-red-100 rounded-md text-sm flex items-center gap-2">
                <FaExclamationTriangle /> {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="wasteType" className={labelStyle}>
                  Type of Waste
                </label>
                <select
                  id="wasteType"
                  value={wasteType}
                  onChange={(e) => setWasteType(e.target.value)}
                  required
                  disabled={!isLoggedIn}
                  className={inputStyle}
                >
                  <option value="" disabled>
                    Select type...
                  </option>
                  <option value="plastic">Plastic</option>
                  <option value="paper">Paper & Cardboard</option>
                  <option value="glass">Glass</option>
                  <option value="metal">Metal</option>
                  <option value="ewaste">E-Waste</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="quantity" className={labelStyle}>
                  Estimated Quantity
                </label>
                <input
                  type="text"
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 3 bags or ~10kg"
                  required
                  disabled={!isLoggedIn}
                  className={inputStyle}
                />
              </div>
              <div>
                <label htmlFor="address" className={labelStyle}>
                  Pickup Address & Notes
                </label>
                <textarea
                  id="address"
                  rows="4"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Full address and any specific instructions..."
                  required
                  disabled={!isLoggedIn}
                  className={inputStyle}
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  disabled={!isLoggedIn}
                  className={`w-full flex justify-center items-center gap-2 py-3 px-4 rounded-md text-sm font-semibold transition-colors duration-200 shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-light disabled:opacity-50 disabled:cursor-not-allowed ${
                    isLoggedIn
                      ? "bg-primary hover:bg-primary-hover text-white focus-visible:ring-primary"
                      : "bg-gray-600 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Submit Request <FaPaperPlane />
                </button>
              </div>
            </form>
          </>
        ) : (
          // Success Message
          <div className="text-center p-6 text-green-100">
            <FaCheckCircle className="h-12 w-12 mx-auto mb-4 text-green-400" />
            <h3 className="text-2xl font-semibold mb-2">Request Submitted!</h3>
            <p className="text-green-200">
              Thank you! Your simulated pickup request has been logged.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServicesPage;
