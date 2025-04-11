// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; // Updated path
import { Menu, X, LogOut, LogIn } from 'react-feather';

const Navbar = () => {
  const { isLoggedIn, logout, user } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on resize if window gets larger
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false); // Close menu on logout
    navigate('/'); // Redirect to home after logout
  };

  // Shared classes for nav links for consistency
  const commonLinkClasses = "px-3 lg:px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ease-in-out outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark";
  const inactiveLinkClasses = "text-light-medium hover:text-white hover:bg-dark-light"; // Use theme colors
  const activeLinkClasses = "text-white bg-primary/20 font-semibold"; // Subtle primary accent for active

  // Shared classes for mobile links
  const mobileLinkClasses = "block text-base w-full text-left py-2.5";

  return (
    // Sticky nav with background blur
    <nav className="sticky top-0 z-50 bg-dark/90 backdrop-blur-lg shadow-md border-b border-dark-light"> {/* Use theme colors */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Site Title */}
          <Link
            to="/"
            className="flex-shrink-0 text-xl font-bold text-white tracking-tight hover:opacity-90 transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark rounded"
            onClick={() => setMenuOpen(false)}
          >
            Zero Waste Network
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
            <NavLink to="/" className={({ isActive }) => `${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>Home</NavLink>
            <NavLink to="/services" className={({ isActive }) => `${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>Services</NavLink>
            <NavLink to="/products" className={({ isActive }) => `${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>Products</NavLink>
            {isLoggedIn && <NavLink to="/orders" className={({ isActive }) => `${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>My Orders</NavLink>}
          </div>

           {/* Desktop Auth Area */}
           <div className="hidden md:flex items-center space-x-4">
              {isLoggedIn ? (
                 <>
                   <span className="text-sm text-light-dark hidden lg:inline mr-2" aria-label="User greeting"> {/* Use theme color */}
                     Welcome, {user?.username || 'User'}!
                   </span>
                   <button
                     onClick={handleLogout}
                     title="Logout"
                     className="flex items-center gap-1.5 bg-dark-light hover:bg-dark-lighter text-light-dark hover:text-light px-3 py-1.5 rounded-md text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"> {/* Use theme colors */}
                     <LogOut size={16} /> Logout
                   </button>
                 </>
              ) : (
                <Link
                   to="/login"
                   title="Login / Sign Up"
                   className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white px-4 py-1.5 rounded-md text-sm font-semibold transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"> {/* Use theme colors */}
                   <LogIn size={16} /> Login
                 </Link>
              )}
           </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
             <button onClick={() => setMenuOpen(!menuOpen)}
               aria-controls="mobile-menu" // Accessibility
               aria-expanded={menuOpen}
               className="inline-flex items-center justify-center p-2 rounded-md text-light-dark hover:text-white hover:bg-dark-light focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition"> {/* Use theme color */}
               <span className="sr-only">Open main menu</span>
               {menuOpen ? <X className="block h-6 w-6" aria-hidden="true"/> : <Menu className="block h-6 w-6" aria-hidden="true" />}
             </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {/* Transition on max-height and opacity */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-dark shadow-xl overflow-hidden transition-all duration-300 ease-out border-t border-dark-light ${
          menuOpen ? 'max-h-[calc(100vh-64px)] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
        id="mobile-menu"
      >
          {/* Mobile Nav Links */}
          <div className="px-3 pt-3 pb-4 space-y-1.5">
            <NavLink to="/" className={({ isActive }) => `${mobileLinkClasses} ${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`} onClick={() => setMenuOpen(false)}>Home</NavLink>
            <NavLink to="/services" className={({ isActive }) => `${mobileLinkClasses} ${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`} onClick={() => setMenuOpen(false)}>Services</NavLink>
            <NavLink to="/products" className={({ isActive }) => `${mobileLinkClasses} ${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`} onClick={() => setMenuOpen(false)}>Products</NavLink>
            {isLoggedIn && <NavLink to="/orders" className={({ isActive }) => `${mobileLinkClasses} ${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`} onClick={() => setMenuOpen(false)}>My Orders</NavLink>}
          </div>
          <div className="pt-4 pb-4 border-t border-dark-light px-4">
            {isLoggedIn ? (
                <div className="space-y-3">
                    <div className="text-sm text-light-dark px-1" aria-label="User identity">
                        Logged in as: <span className="font-medium text-light-medium">{user?.username || 'User'}</span>
                    </div>
                    <button onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-1.5 bg-dark-light hover:bg-dark-lighter text-light-dark hover:text-light px-3 py-2.5 rounded-md text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"> 
                      <LogOut size={18} /> Logout
                    </button>
                </div>
            ) : (
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-hover text-white px-3 py-2.5 rounded-md text-base font-semibold transition-colors shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"> 
                  <LogIn size={18} /> Login / Sign Up
                </Link>
            )}
          </div>
      </div>
    </nav>
  );
};

export default Navbar;