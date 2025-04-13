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
      <div className="relative bg-gradient-to-r from-primary to-secondary py-28 md:py-40 text-center overflow-hidden">
        <Container>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-8 leading-tight tracking-wide text-shadow-xl">
            Revolutionize Your Recycling
            <span className="text-accent"> Today.</span>
          </h1>
          <p className="text-md sm:text-lg text-light-medium mb-14 max-w-4xl mx-auto">
            Join the Zero Waste movement. Effortlessly schedule pickups and shop
            sustainable, recycled goods to create a greener tomorrow.
          </p>
          {/* Button group with more distinct hover effect */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
            <Link
              to="/services"
              className="w-full sm:w-auto inline-block bg-accent hover:bg-accent-dark text-white font-semibold py-4 px-12 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 ease-in-out"
            >
              Schedule Pickup
            </Link>
            <Link
              to="/products"
              className="w-full sm:w-auto inline-block bg-dark-light hover:bg-dark-lighter text-light-medium hover:text-white font-semibold py-4 px-12 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 ease-in-out"
            >
              Shop Recycled Goods
            </Link>
          </div>
        </Container>
      </div>

      {/* ---- Features Section ---- */}
      <div className="py-20 bg-dark-light relative">
        <Container>
          <h2 className="text-3xl sm:text-4xl font-semibold text-center text-white mb-16">
            How We Help
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {/* Feature Card 1 */}
            <div className="bg-dark p-8 rounded-3xl shadow-xl transition-all duration-300 transform hover:scale-105 hover:rotate-2 hover:shadow-2xl flex flex-col items-center space-y-6">
              <div className="bg-primary/20 p-6 rounded-full mb-4">
                <FaRecycle className="text-5xl text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Easy Recycling</h3>
              <p className="text-light-medium text-sm">
                Schedule hassle-free waste pickups with a simple online process.
                Quick, easy, and efficient.
              </p>
            </div>
            {/* Feature Card 2 */}
            <div className="bg-dark p-8 rounded-3xl shadow-xl transition-all duration-300 transform hover:scale-105 hover:rotate-2 hover:shadow-2xl flex flex-col items-center space-y-6">
              <div className="bg-primary/20 p-6 rounded-full mb-4">
                <FaShoppingBag className="text-5xl text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Sustainable Shop</h3>
              <p className="text-light-medium text-sm">
                Browse eco-friendly, recycled products that help save the planet.
                Give waste materials a second life.
              </p>
            </div>
            {/* Feature Card 3 */}
            <div className="bg-dark p-8 rounded-3xl shadow-xl transition-all duration-300 transform hover:scale-105 hover:rotate-2 hover:shadow-2xl flex flex-col items-center space-y-6">
              <div className="bg-primary/20 p-6 rounded-full mb-4">
                <FaUsers className="text-5xl text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Join the Network</h3>
              <p className="text-light-medium text-sm">
                Become part of a community dedicated to reducing waste and
                supporting sustainable practices.
              </p>
            </div>
          </div>
        </Container>
      </div>

      {/* ---- Call to Action Section ---- */}
      <div className="bg-gradient-to-l from-primary to-secondary py-20 text-center text-white">
        <Container>
          <h3 className="text-3xl sm:text-4xl font-semibold mb-6">
            Ready to Make a Difference?
          </h3>
          <p className="text-lg sm:text-xl mb-10 max-w-xl mx-auto">
            {!isLoggedIn
              ? "Sign up or log in to schedule your first pickup or explore our sustainable product range."
              : "Schedule your next pickup or continue browsing our eco-friendly products."}
          </p>
          <Link
            to={isLoggedIn ? "/services" : "/login"}
            className="inline-block bg-accent hover:bg-accent-dark text-white font-semibold py-4 px-12 rounded-full shadow-xl transform transition-all duration-300 hover:scale-105 ease-in-out"
          >
            {isLoggedIn ? "Schedule Pickup" : "Get Started"}
          </Link>
        </Container>
      </div>
    </div>
  );
};

export default HomePage;
