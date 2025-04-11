// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark border-t border-dark-light mt-16 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-light-dark text-sm">
          <p>© {currentYear} Zero Waste Network. All Rights Reserved.</p>
          <p className="mt-1">
            <Link
              to="/privacy"
              className="hover:text-primary transition-colors duration-200 focus:outline-none focus-visible:text-primary focus-visible:underline"
            >
              Privacy Policy
            </Link>
            <span className="mx-1">|</span>
            <Link
              to="/terms"
              className="hover:text-primary transition-colors duration-200 ml-1 focus:outline-none focus-visible:text-primary focus-visible:underline"
            >
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
