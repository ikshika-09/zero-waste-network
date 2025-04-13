import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaShoppingCart, FaMapMarkerAlt, FaCreditCard } from "react-icons/fa";

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/orders/my-orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.data.success) {
          setOrders(res.data.orders);
        }
      } catch (err) {
        console.error("Failed to fetch orders:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-dark py-12 px-4 text-light animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-center text-primary flex items-center justify-center gap-3">
          <FaShoppingCart className="text-primary" />
          My Orders
        </h1>

        {loading ? (
          <p className="text-center text-gray-400">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="text-center text-gray-500">No orders found.</p>
        ) : (
          <div className="space-y-10">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-dark-light border border-dark rounded-xl shadow-lg p-6 transition hover:shadow-2xl"
              >
                <div className="mb-4 border-b border-gray-700 pb-3 flex flex-col sm:flex-row sm:justify-between">
                  <div>
                    <p className="text-green-400 font-semibold text-sm sm:text-base">
                      Order ID: #{order._id}
                    </p>
                    <p className="text-xs text-light-medium">
                      Placed on: {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="mt-2 sm:mt-0 text-right">
                    <p className="text-sm text-light">
                      <span className="font-medium text-light-medium">Total:</span>{" "}
                      ₹{order.totalAmount}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {order.cartItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-dark border border-gray-700 rounded-md p-4 flex space-x-4"
                    >
                      <img
                        src={item.imageUrl || "https://via.placeholder.com/80"}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-md border border-gray-600"
                      />
                      <div className="flex-1">
                        <h4 className="text-base font-semibold">{item.name}</h4>
                        <p className="text-sm text-light-medium">Qty: {item.quantity}</p>
                        <p className="text-green-400 font-semibold mt-1">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-700 text-sm text-light-medium space-y-2">
                  <p className="flex items-center gap-2">
                    <FaCreditCard className="text-primary" />
                    <span>Payment Method:</span>
                    <span className="font-semibold text-light">{order.paymentMethod}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-primary" />
                    <span>Shipping Address:</span>
                    <span className="font-semibold text-light">{order.user.address}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrdersPage;
