import React from "react";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`,{
      duration: 3000, // 3 seconds
    });
  };

  return (
    <div className="bg-dark-light text-light rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-bold">{product.name}</h3>
        <p className="text-sm text-light-medium">{product.description}</p>
        <p className="text-green-400 font-semibold text-md">₹{product.price}</p>
        <button
          className="mt-2 w-full bg-primary text-white py-1.5 rounded hover:bg-primary-hover transition"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
