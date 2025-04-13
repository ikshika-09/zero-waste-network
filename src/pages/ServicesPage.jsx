import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios"; // ✅ 1. Axios import
import {
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

const ServicesPage = () => {
  const [wasteType, setWasteType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [address, setAddress] = useState("");
  const [wasteDesc, setWasteDesc] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  // ✅ 3. Replace handleSubmit with the updated version
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setSubmitted(false);

    if (!isLoggedIn) {
      setFormError("Please login to schedule a pickup.");
      return;
    }

    if (
      !wasteType ||
      !quantity ||
      !phone ||
      !pickupDate ||
      !pickupTime ||
      !address
    ) {
      setFormError("Please fill in all required fields.");
      return;
    }

    try {
      setIsSubmitting(true);

      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/pickup`, // Adjust URL as per your backend
        {
          wasteType,
          quantity,
          phone,
          pickupDate,
          pickupTime,
          address,
          wasteDesc,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 201) {
        setSubmitted(true);
        setSubmittedData({
          wasteType,
          quantity,
          phone,
          pickupDate,
          pickupTime,
          address,
          wasteDesc,
        });
        setWasteType("");
        setQuantity("");
        setPhone("");
        setPickupDate("");
        setPickupTime("");
        setAddress("");
        setWasteDesc("");
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setFormError(
        error.response?.data?.message || "Error submitting request."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle =
  "block w-full px-4 py-3 border bg-dark-lighter border-gray-700 rounded-lg text-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition duration-300 sm:text-sm disabled:opacity-60 disabled:cursor-not-allowed";
const labelStyle =
  "block text-sm font-medium text-light-medium mb-2 tracking-wide";

return (
  <div className="max-w-3xl mx-auto py-14 px-6 sm:px-8 lg:px-10 animate-fade-in">
    <div
      className={`p-8 md:p-10 rounded-2xl shadow-2xl border transition-all duration-500 ${
        submitted
          ? "bg-green-900/80 border-green-500"
          : "bg-dark-light border-dark"
      }`}
    >
      {!submitted ? (
        <>
          <h2 className="text-3xl font-extrabold text-center text-white mb-8 tracking-tight">
            Schedule Waste Pickup
          </h2>

          {!isLoggedIn && (
            <div className="mb-6 p-4 bg-yellow-900 border border-yellow-600 text-yellow-100 rounded-lg text-sm flex items-center gap-2 shadow-inner">
              <FaExclamationTriangle className="text-yellow-300 animate-pulse" />
              Please{" "}
              <Link
                to="/login"
                state={{ from: { pathname: "/services" } }}
                className="font-semibold underline hover:text-white transition"
              >
                login
              </Link>{" "}
              to use this service.
            </div>
          )}

          {formError && isLoggedIn && (
            <div className="mb-6 p-4 bg-red-900 border border-red-600 text-red-100 rounded-lg text-sm flex items-center gap-2 shadow-inner">
              <FaExclamationTriangle className="text-red-300" /> {formError}
            </div>
          )}

          {isSubmitting && (
            <div className="mb-6 p-4 bg-blue-900 border border-blue-600 text-blue-100 rounded-lg text-sm flex items-center gap-2 animate-pulse shadow-inner">
              <FaPaperPlane className="animate-bounce" /> Sending request...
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
              <label htmlFor="phone" className={labelStyle}>
                Contact Number
              </label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g., 9876543210"
                required
                disabled={!isLoggedIn}
                className={inputStyle}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="pickupDate" className={labelStyle}>
                  Preferred Pickup Date
                </label>
                <input
                  type="date"
                  id="pickupDate"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  required
                  disabled={!isLoggedIn}
                  className={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="pickupTime" className={labelStyle}>
                  Preferred Time
                </label>
                <input
                  type="time"
                  id="pickupTime"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  required
                  disabled={!isLoggedIn}
                  className={inputStyle}
                />
              </div>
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
              <label htmlFor="wasteDesc" className={labelStyle}>
                Additional Waste Description (Optional)
              </label>
              <textarea
                id="wasteDesc"
                rows="2"
                value={wasteDesc}
                onChange={(e) => setWasteDesc(e.target.value)}
                placeholder="e.g., 5 old phone batteries"
                disabled={!isLoggedIn}
                className={inputStyle}
              ></textarea>
            </div>

            <div>
              <button
                type="submit"
                disabled={!isLoggedIn}
                className={`w-full flex justify-center items-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-light shadow-md ${
                  isLoggedIn
                    ? "bg-primary hover:bg-primary-hover text-white focus-visible:ring-primary"
                    : "bg-gray-600 text-gray-300 cursor-not-allowed"
                }`}
              >
                Submit Request <FaPaperPlane />
              </button>
            </div>
          </form>
        </>
      ) : (
        <div className="text-center p-6 text-green-100">
          <FaCheckCircle className="h-12 w-12 mx-auto mb-4 text-green-400 animate-ping-slow" />
          <h3 className="text-2xl font-semibold mb-2">Request Submitted!</h3>
          <p className="text-green-200 mb-4">
            Thank you! Your pickup request has been successfully logged.
          </p>
          <button
            onClick={() =>
              navigate("/pickup-bill", { state: { pickup: submittedData } })
            }
            className="mt-4 px-6 py-2 bg-primary hover:bg-primary-hover text-white font-semibold rounded-md shadow transition-all"
          >
            View Pickup Bill
          </button>
        </div>
      )}
    </div>
  </div>
);
};

export default ServicesPage;