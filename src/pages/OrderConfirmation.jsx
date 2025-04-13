// pages/OrderConfirmation.js
import { useParams, Link } from "react-router-dom";

const OrderConfirmation = () => {
  const { orderId } = useParams();

  return (
    <div className="min-h-screen bg-dark text-white flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl font-bold mb-4 text-green-400">Thank you for your order!</h1>
      <p className="mb-2">Your order has been placed successfully.</p>
      <p className="mb-4">Order ID: <span className="font-mono text-light-medium">{orderId}</span></p>
      <Link to="/products" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded">
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderConfirmation;
