import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { FaShoppingCart } from "react-icons/fa";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const handleBuyClick = () => {
    if (isLoggedIn) {
      // In a real app, you'd add to cart or start checkout
      console.log("Simulating purchase intent for:", product.name);
      // Pass product info to Orders page for confirmation message
      navigate("/orders", { state: { product } });
    } else {
      // Redirect to login, passing the intended destination
      alert("Please log in to purchase products.");
      navigate("/login", { state: { from: { pathname: "/products" } } });
    }
  };

  return (
    // Card container: full height, flex column, theme bg, shadows, transitions
    <div className="group flex flex-col h-full bg-dark-light rounded-lg overflow-hidden shadow-md hover:shadow-lg border border-transparent hover:border-dark-lighter transition-all duration-300">
      {/* Image container: fixed height, overflow hidden for zoom effect */}
      <div className="relative overflow-hidden h-48">
        <img
          src={
            product.imageUrl ||
            "https://via.placeholder.com/300x200/1F2937/9CA3AF?text=No+Image"
          } // Fallback image
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
          loading="lazy" // Basic lazy loading
        />
        {/* Optional: Add an overlay on hover? */}
      </div>

      {/* Content area: padding, flex grow to push button down */}
      <div className="p-4 flex flex-col flex-grow">
        <h3
          className="text-lg font-semibold mb-1 text-light truncate"
          title={product.name}
        >
          {" "}
          {/* Truncate and add title for full name */}
          {product.name}
        </h3>
        {/* Description: Limit lines, allow growing */}
        <p className="text-sm text-light-medium mb-3 flex-grow line-clamp-3">
          {product.description}
        </p>

        {/* Footer: Button and Price aligned at bottom */}
        <div className="flex justify-between items-center mt-auto pt-3 border-t border-dark-lighter">
          {" "}
          {/* Use theme border color */}
          <p className="text-xl font-bold text-primary">
            ${product.price?.toFixed(2) ?? "N/A"}{" "}
            {/* Handle potential missing price */}
          </p>
          <button
            onClick={handleBuyClick}
            aria-label={`Buy ${product.name} now`}
            className="flex items-center gap-1 bg-primary hover:bg-primary-hover text-white text-xs font-semibold py-1.5 px-3 rounded transition-colors duration-200 shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-light" // Correct offset color
          >
            <FaShoppingCart size={12} aria-hidden="true" /> Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
