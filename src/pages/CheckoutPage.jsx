import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { FaMoneyBillWave, FaTruck, FaUser } from "react-icons/fa";

const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", address: "" });
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const deliveryCharge = 50;
  const totalAmount = subtotal + deliveryCharge;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/orders/place-order`,
        {
          shippingDetails: formData,
          cartItems,
          paymentMethod: "Cash on Delivery",
          totalAmount,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        clearCart();
        navigate(`/order-confirmation/${res.data.orderId}`);
      }
    } catch (err) {
      console.error("Order failed:", err.response?.data || err.message);
      alert("Failed to place order. Please try again.");
    }
  };

  return (
    <div className="bg-dark min-h-screen text-white py-12 px-4 animate-fade-in">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: Shipping Info */}
        <div className="bg-dark-light bg-opacity-90 p-8 rounded-2xl shadow-lg backdrop-blur">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-green-400">
            <FaUser className="text-green-500" />
            Shipping Details
          </h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <textarea
              name="address"
              placeholder="Full Address"
              rows="4"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 outline-none"
            />

            <div>
              <label className="block text-sm mb-2 font-semibold text-light-medium">Payment Method</label>
              <div className="flex items-center space-x-3 bg-gray-800 p-3 rounded-md border border-gray-600">
                <input
                  type="radio"
                  name="payment"
                  id="cod"
                  checked
                  readOnly
                  className="accent-green-500 w-4 h-4"
                />
                <label htmlFor="cod" className="flex items-center gap-2 text-white">
                  <FaMoneyBillWave className="text-green-400" />
                  Cash on Delivery
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-transform transform hover:scale-105"
            >
              Place Order
            </button>
          </form>
        </div>

        {/* Right: Summary */}
        <div className="bg-dark-light bg-opacity-90 p-8 rounded-2xl shadow-lg backdrop-blur">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-green-400">
            <FaTruck className="text-green-500" />
            Order Summary
          </h2>

          <div className="space-y-5">
            {cartItems.map((item) => (
              <div key={item.productId} className="flex justify-between border-b border-gray-700 pb-3">
                <div>
                  <p className="font-medium text-lg">{item.name}</p>
                  <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                </div>
                <p className="text-green-400 font-semibold text-lg">₹{item.price * item.quantity}</p>
              </div>
            ))}

            <div className="pt-6 border-t border-gray-700 space-y-3 text-lg text-light">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Delivery Charges</span>
                <span>₹{deliveryCharge}</span>
              </div>
              <div className="flex justify-between font-bold text-xl text-white">
                <span>Total</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
