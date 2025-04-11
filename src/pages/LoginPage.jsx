import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
// Icons
import { User, Key, LogIn as LogInIcon } from "react-feather";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    if (username && password) {
      console.log("Simulating login with:", username);
      login({ username: username });
      navigate(from, { replace: true });
    } else {
      setError("Please enter username and password.");
    }
  };

  const inputWrapperStyle = "relative";
  const inputStyle =
    "appearance-none relative block w-full pl-10 pr-3 py-2.5 border bg-dark-light border-gray-600 rounded-md text-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors sm:text-sm";
  const iconStyle =
    "absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400";

  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-dark animate-fade-in">
      <div className="max-w-md w-full space-y-8 bg-dark-light p-8 rounded-lg shadow-xl border border-dark">
        {" "}
        {/* Subtle border */}
        <div>
          {/* Optional: Icon */}
          {/* <LogInIcon className="mx-auto h-10 w-auto text-primary" /> */}
          <h2 className="mt-6 text-center text-3xl font-bold text-white">
            Login to Your Account
          </h2>
          <p className="mt-2 text-center text-sm text-light-medium">
            Access your services and orders.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {error && (
            <div className="text-red-200 bg-red-900/50 p-3 rounded-md border border-red-700 text-sm text-center">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div className={inputWrapperStyle}>
              <span className={iconStyle}>
                <User />
              </span>
              <label htmlFor="username" className="sr-only">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={inputStyle}
                placeholder="Username"
              />
            </div>
            <div className={inputWrapperStyle}>
              <span className={iconStyle}>
                <Key />
              </span>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputStyle}
                placeholder="Password"
              />
            </div>
          </div>

          {/* Simple demo reminder */}
          <p className="mt-1 text-center text-xs text-gray-500">
            (Demo: Any username/password will work)
          </p>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center items-center gap-2 py-2.5 px-4 rounded-md text-sm font-semibold text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-dark-light transition-colors shadow-md"
            >
              <LogInIcon size={18} /> Sign In
            </button>
          </div>

          {/* Optional: Link to sign up */}
          {/* <p className="mt-4 text-center text-sm text-light-medium">
                  Don't have an account? <Link to="/signup" className="font-medium text-primary hover:text-primary-hover underline">Sign up</Link>
                </p> */}
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
