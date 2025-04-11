import React from "react";
import ProductCard from "../components/ProductCard";
// Your mock product data and imports here...
import img1 from "../assets/react.svg";
import img2 from "../assets/react.svg";

const mockProducts = [
  /* Your existing product array */
  {
    id: "prod1",
    name: "Recycled Plastic Planter",
    description:
      "Durable and stylish planter made from 100% recycled plastic bottles. Great for indoor or outdoor use.",
    price: 15.99,
    imageUrl: img1,
  },
  {
    id: "prod2",
    name: "Upcycled Glass Bottle Lamp",
    description:
      "Unique table lamp crafted from reclaimed glass bottles. Adds an eco-friendly ambiance to any room.",
    price: 45.5,
    imageUrl: img2,
  },
  {
    id: "prod3",
    name: "Recycled Paper Notebook",
    description:
      "Eco-conscious notebook with covers made from recycled cardboard and pages from recycled paper.",
    price: 8.0,
    imageUrl:
      "https://via.placeholder.com/300x200/6b7280/FFFFFF?text=Recycled+Notebook",
  }, // Darker placeholder
  {
    id: "prod4",
    name: "Tire Tread Coasters (Set of 4)",
    description:
      "Quirky and robust coasters made from end-of-life vehicle tires. Protects surfaces in style.",
    price: 12.95,
    imageUrl:
      "https://via.placeholder.com/300x200/6b7280/FFFFFF?text=Tire+Coasters",
  },
];

const ProductsPage = () => {
  return (
    <div className="bg-dark min-h-[calc(100vh-160px)] py-12 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-2">
            Shop Sustainable Products
          </h2>
          <p className="text-light-medium">
            Find unique items made from recycled materials.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mockProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
