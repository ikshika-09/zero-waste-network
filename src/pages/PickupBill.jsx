import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaReceipt,
  FaTruck,
  FaPhoneAlt,
  FaCalendarAlt,
  FaClock,
  FaMapMarkedAlt,
  FaHome,
  FaRedo,
} from "react-icons/fa";

const PickupBill = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pickup = location.state?.pickup;

  if (!pickup) {
    return (
      <div className="text-center py-10 px-6 text-light">
        <h2 className="text-2xl font-semibold text-red-400 mb-4">
          No pickup data found.
        </h2>
        <button
          onClick={() => navigate("/services")}
          className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-hover"
        >
          Go Back to Services
        </button>
      </div>
    );
  }

  const {
    wasteType,
    quantity,
    phone,
    pickupDate,
    pickupTime,
    address,
    wasteDesc,
  } = pickup;

  const pickupID = `#${Math.floor(Math.random() * 1000000)}`;
  const billingAmount = Math.floor(Math.random() * 200 + 50);

  return (
    <div className="max-w-3xl mx-auto mt-12 px-6 py-10 bg-dark-light rounded-xl shadow-lg text-light animate-fade-in">
      <div className="flex items-center justify-center gap-3 mb-8">
        <FaReceipt className="text-green-400 text-3xl" />
        <h2 className="text-3xl font-bold text-green-300 text-center">
          Pickup Confirmation Bill
        </h2>
      </div>

      <div className="bg-dark p-6 rounded-lg shadow-inner space-y-4 text-sm sm:text-base">
        <div className="flex items-center gap-2">
          <FaReceipt className="text-yellow-400" />
          <span>
            <strong>Pickup ID:</strong> {pickupID}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <FaTruck className="text-blue-400" />
          <span>
            <strong>Type of Waste:</strong> {wasteType}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <FaPhoneAlt className="text-purple-400" />
          <span>
            <strong>Contact:</strong> {phone}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <FaCalendarAlt className="text-pink-400" />
          <span>
            <strong>Date:</strong> {pickupDate}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <FaClock className="text-cyan-400" />
          <span>
            <strong>Time:</strong> {pickupTime}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <FaMapMarkedAlt className="text-orange-400" />
          <span>
            <strong>Address:</strong> {address}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <strong>Quantity:</strong> {quantity}
        </div>

        {wasteDesc && (
          <div className="flex items-center gap-2">
            <strong>Additional Notes:</strong> {wasteDesc}
          </div>
        )}

        <div className="mt-4 border-t border-gray-700 pt-4 flex items-center gap-2 text-green-400 text-lg">
          <FaReceipt />
          <strong>Billing Estimate:</strong> ₹{billingAmount}.00
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-md hover:bg-primary-hover transition"
        >
          <FaHome /> Back to Home
        </button>

        <button
          onClick={() => navigate("/services")}
          className="flex items-center gap-2 px-5 py-2 bg-green-700 text-white rounded-md hover:bg-green-800 transition"
        >
          <FaRedo /> Book Another Pickup
        </button>
      </div>
    </div>
  );
};

export default PickupBill;
