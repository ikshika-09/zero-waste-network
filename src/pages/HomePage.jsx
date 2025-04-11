import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx"; // Correct path
import { FaRecycle, FaShoppingBag, FaUsers } from "react-icons/fa";
import Container from "../components/Container.jsx"; // Import Container

const HomePage = () => {
  const { isLoggedIn } = useAuth();

  return (
    // Add fade-in animation to the main div
    <div className="animate-fade-in">
      {/* ---- Hero Section ---- */}
      <div className="bg-dark pt-16 pb-24 md:pt-24 md:pb-32 text-center">
        <Container>
          {" "}
          {/* Use Container for padding/width */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight tracking-tight">
            Streamline Your Recycling Effort
            <span className="text-primary">.</span>
          </h1>
          <p className="text-lg sm:text-xl text-light-medium mb-8 max-w-3xl mx-auto">
            Connect with the Zero Waste Network for convenient waste collection
            services and discover sustainable products made from recycled
            materials.
          </p>
          {/* Button group */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/services"
              className="w-full sm:w-auto inline-block bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-8 rounded-md transition-colors duration-200 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
            >
              Schedule Pickup
            </Link>
            <Link
              to="/products"
              className="w-full sm:w-auto inline-block bg-dark-light hover:bg-dark-lighter text-light-medium hover:text-light font-semibold py-3 px-8 rounded-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-light"
            >
              Shop Recycled Goods
            </Link>
          </div>
        </Container>
      </div>

      {/* ---- Features Section ---- */}
      <div className="py-16 lg:py-24 bg-dark-light">
        <Container>
          {" "}
          {/* Use Container */}
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            How We Help
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* Feature Card */}
            <div className="bg-dark p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center">
              <div className="bg-primary/10 p-3 rounded-full mb-4 inline-block">
                <FaRecycle className="text-4xl text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Easy Recycling
              </h3>
              <p className="text-light-medium text-sm">
                Request waste pickups hassle-free through our simple online
                platform. Quick, easy, and efficient.
              </p>
            </div>
            {/* Feature Card */}
            <div className="bg-dark p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center">
              <div className="bg-primary/10 p-3 rounded-full mb-4 inline-block">
                <FaShoppingBag className="text-4xl text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Sustainable Shop
              </h3>
              <p className="text-light-medium text-sm">
                Browse unique, eco-friendly products crafted from recycled
                waste. Give materials a second life.
              </p>
            </div>
            {/* Feature Card */}
            <div className="bg-dark p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center">
              <div className="bg-primary/10 p-3 rounded-full mb-4 inline-block">
                <FaUsers className="text-4xl text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Join the Network
              </h3>
              <p className="text-light-medium text-sm">
                Become part of a community committed to reducing waste and
                promoting a sustainable future.
              </p>
            </div>
          </div>
        </Container>
      </div>

      {/* ---- Call to Action Section ---- */}
      <div className="bg-dark py-16 lg:py-24 text-center">
        <Container>
          {" "}
          {/* Use Container */}
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Make a Difference?
          </h3>
          <p className="mb-8 text-light-medium max-w-xl mx-auto">
            {!isLoggedIn
              ? "Sign up or log in to schedule your first pickup or explore our sustainable product range."
              : "Schedule your next pickup or continue browsing our eco-friendly products."}
          </p>
          <Link
            to={isLoggedIn ? "/services" : "/login"} // Direct logged-in users to services, others to login
            className="inline-block bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-8 rounded-md transition-colors duration-200 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
          >
            {isLoggedIn ? "Schedule Pickup" : "Get Started"}
          </Link>
        </Container>
      </div>
    </div>
  );
};

export default HomePage;
