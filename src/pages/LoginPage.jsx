import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { User, Key, LogIn as LogInIcon, UserPlus } from "react-feather";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter username and password.");
      return;
    }

    const url = isSignup
      ? `${import.meta.env.VITE_BACKEND_URL}/api/auth/signup`
      : `${import.meta.env.VITE_BACKEND_URL}/api/auth/login`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Something went wrong");
        return;
      }

      login({ token: data.token, user: data.user });
      navigate(from, { replace: true });
    } catch (err) {
      console.error("Auth error:", err);
      setError("Something went wrong. Please try again.");
    }
  };

  const toggleMode = () => {
    setIsSignup((prev) => !prev);
    setError("");
    setUsername("");
    setPassword("");
  };

  const inputWrapperStyle = "relative";
  const inputStyle =
    "appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-600 bg-dark-light rounded-md text-light placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition duration-300 ease-in-out sm:text-sm";
  const iconStyle =
    "absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400";

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-dark/90 via-dark/80 to-dark/70 animate-fade-in">
      <div className="max-w-md w-full space-y-8 bg-dark-light p-10 rounded-2xl shadow-lg border border-dark-light">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-white mb-3">
            {isSignup ? "Create an Account" : "Login to Your Account"}
          </h2>
          <p className="text-lg text-light-medium mb-6">
            {isSignup ? "Sign up to start using the app." : "Access your services and orders."}
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="text-red-200 bg-red-800 p-4 rounded-md border border-red-600 text-sm text-center mb-4">
              {error}
            </div>
          )}
          <div className="space-y-6">
            <div className={inputWrapperStyle}>
              <span className={iconStyle}>
                <User />
              </span>
              <input
                type="text"
                placeholder="Username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={inputStyle}
              />
            </div>
            <div className={inputWrapperStyle}>
              <span className={iconStyle}>
                <Key />
              </span>
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputStyle}
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full flex justify-center items-center gap-3 py-3 px-6 rounded-md text-sm font-semibold text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-dark-light transition-all ease-in-out shadow-lg"
          >
            {isSignup ? <UserPlus size={20} /> : <LogInIcon size={20} />}
            {isSignup ? "Sign Up" : "Sign In"}
          </button>
          <p className="text-center text-sm text-light-medium mt-6">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={toggleMode}
              className="text-primary font-medium hover:underline"
            >
              {isSignup ? "Login here" : "Sign up here"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
