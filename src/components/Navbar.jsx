import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Menu, X, LogOut, LogIn, ShoppingCart } from "react-feather";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { isLoggedIn, logout, user } = useAuth();
  const { cartItems, clearCart, setCartItems } = useCart();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false); // 🔥 Confirm modal

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [menuOpen]);

  const handleLogoutConfirmed = () => {
    logout();
    clearCart();
    setCartItems([]);
    navigate("/login");
  };

  const commonLinkClasses =
    "px-3 lg:px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ease-in-out outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark";
  const inactiveLinkClasses =
    "text-light-medium hover:text-white hover:bg-dark-light";
  const activeLinkClasses = "text-white bg-primary/20 font-semibold";
  const mobileLinkClasses = "block text-base w-full text-left py-2.5";

  return (
    <>
      <nav className="sticky top-0 z-50 bg-dark/90 backdrop-blur-lg shadow-md border-b border-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center space-x-2 text-white hover:opacity-90"
              onClick={() => setMenuOpen(false)}
            >
              <img
                src="/images/logo.png"
                alt="Zero Waste Logo"
                className="w-12 h-15 object-contain"
              />
              <span className="text-xl font-bold">Zero Waste Network</span>
            </Link>

            <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
              {["/", "/services", "/products", "/bills"].map((path, i) => {
                const names = ["Home", "Services", "Products", "My Bills"];
                return (
                  <NavLink
                    key={path}
                    to={path}
                    className={({ isActive }) =>
                      `${commonLinkClasses} ${
                        isActive ? activeLinkClasses : inactiveLinkClasses
                      }`
                    }
                  >
                    {names[i]}
                  </NavLink>
                );
              })}

              {isLoggedIn && (
                <NavLink
                  to="/orders"
                  className={({ isActive }) =>
                    `${commonLinkClasses} ${
                      isActive ? activeLinkClasses : inactiveLinkClasses
                    }`
                  }
                >
                  My Orders
                </NavLink>
              )}

              {isLoggedIn && (
                <Link
                  to="/cart"
                  className="relative text-light-dark hover:text-white transition"
                >
                  <ShoppingCart size={20} />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                      {cartItems.reduce(
                        (total, item) => total + item.quantity,
                        0
                      )}
                    </span>
                  )}
                </Link>
              )}
            </div>

            <div className="hidden md:flex items-center space-x-4">
              {isLoggedIn ? (
                <>
                  <span className="text-sm text-light-dark hidden lg:inline mr-2">
                    Welcome, {user?.username || "User"}!
                  </span>
                  <button
                    onClick={() => setShowConfirm(true)} // 👈 Trigger modal
                    className="flex items-center gap-1.5 bg-dark-light hover:bg-dark-lighter text-light-dark hover:text-light px-3 py-1.5 rounded-md text-sm font-medium"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white px-4 py-1.5 rounded-md text-sm font-semibold"
                >
                  <LogIn size={16} /> Login
                </Link>
              )}
            </div>

            <div className="md:hidden flex items-center space-x-3">
              {isLoggedIn && (
                <Link
                  to="/cart"
                  className="relative text-light-dark hover:text-white transition"
                >
                  <ShoppingCart size={22} />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                      {cartItems.reduce(
                        (total, item) => total + item.quantity,
                        0
                      )}
                    </span>
                  )}
                </Link>
              )}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 rounded-md text-light-dark hover:text-white hover:bg-dark-light"
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 ${
            menuOpen
              ? "max-h-[calc(100vh-64px)] opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          } bg-dark border-t border-dark-light`}
        >
          <div className="px-3 pt-3 pb-4 space-y-1.5">
            {["/", "/services", "/products", "/bills"].map((path, i) => {
              const names = ["Home", "Services", "Products", "My Bills"];
              return (
                <NavLink
                  key={path}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `${mobileLinkClasses} ${commonLinkClasses} ${
                      isActive ? activeLinkClasses : inactiveLinkClasses
                    }`
                  }
                >
                  {names[i]}
                </NavLink>
              );
            })}

            {isLoggedIn && (
              <NavLink
                to="/orders"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `${mobileLinkClasses} ${commonLinkClasses} ${
                    isActive ? activeLinkClasses : inactiveLinkClasses
                  }`
                }
              >
                My Orders
              </NavLink>
            )}
          </div>

          <div className="pt-4 pb-4 border-t border-dark-light px-4">
            {isLoggedIn ? (
              <div className="space-y-3">
                <p className="text-sm text-light-dark px-1">
                  Logged in as:{" "}
                  <span className="font-medium text-light-medium">
                    {user?.username || "User"}
                  </span>
                </p>
                <button
                  onClick={() => setShowConfirm(true)}
                  className="w-full flex items-center justify-center gap-1.5 bg-dark-light hover:bg-dark-lighter text-light-dark hover:text-light px-3 py-2.5 rounded-md text-base font-medium"
                >
                  <LogOut size={18} /> Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="w-full flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-hover text-white px-3 py-2.5 rounded-md text-base font-semibold"
              >
                <LogIn size={18} /> Login / Sign Up
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* 🔥 Logout Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition">
          <div className="bg-dark-light p-6 rounded-lg shadow-xl w-full max-w-sm mx-auto animate-fade-in-up">
            <h3 className="text-lg font-semibold text-white mb-3">
              Are you sure you want to logout?
            </h3>
            <div className="flex justify-end space-x-3 mt-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded bg-gray-700 text-white hover:bg-gray-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowConfirm(false);
                  handleLogoutConfirmed();
                }}
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
