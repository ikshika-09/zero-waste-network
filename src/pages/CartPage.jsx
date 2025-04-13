import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const CartPage = () => {
  const { cartItems, removeFromCart, clearCart, loading, updateQuantity } = useCart();
  const navigate = useNavigate(); // Initialize useNavigate

  if (loading) {
    return (
      <div className="bg-dark min-h-[calc(100vh-160px)] py-10 px-4 text-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-light-medium">Loading your cart...</p>
        </div>
      </div>
    );
  }

  // Calculate the total price
  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);

  // Handle Continue Shopping button click
  const handleContinueShopping = () => {
    navigate("/products"); // Navigate to the products page
  };

  return (
    <div className="bg-dark min-h-[calc(100vh-160px)] py-10 px-4 text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">Your Cart</h2>

        {cartItems.length === 0 ? (
          <p className="text-light-medium text-center">Your cart is empty.</p>
        ) : (
          <>
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.productId}
                  className="bg-dark-light p-6 rounded-lg shadow-lg flex items-center justify-between hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div>
                      <h4 className="font-semibold text-lg">{item.name}</h4>
                      <p className="text-sm text-light-medium">₹{item.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-gray-300 rounded-lg px-4 py-2">
                      <button
                        onClick={() => updateQuantity(item.productId, 'decrement')}
                        className="text-sm text-red-500 hover:text-red-600"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        min="1"
                        className="w-12 text-center bg-transparent text-white border-none focus:outline-none"
                        onChange={(e) => updateQuantity(item.productId, 'update', e.target.value)}
                      />
                      <button
                        onClick={() => updateQuantity(item.productId, 'increment')}
                        className="text-sm text-green-500 hover:text-green-600"
                      >
                        +
                      </button>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <p className="text-green-400 font-semibold">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="text-sm text-red-400 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-8">
              <div>
                <p className="text-xl font-semibold text-white">Total: ₹{totalAmount}</p>
              </div>
              <div className="space-x-4">
                <button
                  onClick={clearCart}
                  className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
                >
                  Clear Cart
                </button>
                <button
                  onClick={() => navigate("/checkout")}
                  className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
                >
                  Checkout
                </button>
              </div>
            </div>
            <div className="text-center mt-6">
              <button
                onClick={handleContinueShopping} // Trigger navigate when clicked
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;
