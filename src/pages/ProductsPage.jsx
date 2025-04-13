import React from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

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
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
