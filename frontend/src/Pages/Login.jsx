// src/Pages/Login.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaArrowRight, FaLock, FaEnvelope, FaFire } from "react-icons/fa";

export default function Login() {
  const [activeTab, setActiveTab] = useState("login"); // "login" or "admin"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedEmail = localStorage.getItem("savedEmail");
    const savedRemember = localStorage.getItem("rememberMe");
    if (savedEmail && savedRemember === "true") {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const validateForm = () => {
    setError("");
    if (!email || !password) {
      setError("Please fill in all required fields");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
          role: activeTab === "login" ? "user" : "admin",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        // backend sends { error: "..." }
        setError(data.error || data.message || "Invalid email, password, or role");
        setIsLoading(false);
        return;
      }

      // Backend returns { authToken, role, email, name, redirect, message }
      const authToken = data.authToken || data.token || data.accessToken;
      if (!authToken) {
        setError("Server response missing authentication token.");
        setIsLoading(false);
        return;
      }

      // Save auth token & user info
      localStorage.setItem("authToken", authToken);
      localStorage.setItem("userRole", data.role || (activeTab === "login" ? "user" : "admin"));
      localStorage.setItem("userEmail", data.email || email.trim().toLowerCase());
      localStorage.setItem("userName", data.name || "");

      // Remember me
      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
        localStorage.setItem("savedEmail", email.trim().toLowerCase());
      } else {
        localStorage.removeItem("rememberMe");
        localStorage.removeItem("savedEmail");
      }

      setIsLoading(false);

      // Redirect to path returned by backend, fallback to dashboards
      const redirectTo = data.redirect || (activeTab === "login" ? "/dashboard/operationsdashboard" : "/dashboard/trainingdashboard");
      navigate(redirectTo);
    } catch (err) {
      console.error(err);
      setError("Server error. Try again later.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-red-900 to-black px-4 py-10">
      <div className="w-full max-w-md bg-gradient-to-b from-gray-800 to-gray-900 shadow-2xl rounded-2xl overflow-hidden border border-red-800/30">
        <div className="bg-gradient-to-r from-red-800 via-red-700 to-red-800 p-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <FaFire className="text-3xl text-white animate-pulse" />
            <h1 className="text-2xl font-bold text-white tracking-wide">FIREFIGHTER SYSTEM</h1>
          </div>
          <p className="text-red-200 text-sm">Emergency Response & Management</p>
        </div>

        {/* Tabs */}
        <div className="flex">
          <button
            onClick={() => setActiveTab("login")}
            className={`flex-1 py-4 font-semibold text-center transition-all duration-300 relative ${
              activeTab === "login"
                ? "text-white bg-gradient-to-r from-red-800/20 to-red-900/20"
                : "text-red-300 hover:text-white hover:bg-red-900/10"
            }`}
          >
            User Login
            {activeTab === "login" && <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>}
          </button>
          <button
            onClick={() => setActiveTab("admin")}
            className={`flex-1 py-4 font-semibold text-center transition-all duration-300 relative ${
              activeTab === "admin"
                ? "text-white bg-gradient-to-r from-red-800/20 to-red-900/20"
                : "text-red-300 hover:text-white hover:bg-red-900/10"
            }`}
          >
            Admin Login
            {activeTab === "admin" && <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>}
          </button>
        </div>

        <div className="p-8">
          {/* Heading */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              {activeTab === "login" ? "Welcome Back, Officer" : "Admin Secure Access"}
            </h2>
            <p className="text-red-300">
              {activeTab === "login" ? "Sign in to access emergency dashboard" : "Restricted administrative panel"}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-900/30 border border-red-700 text-red-200 px-4 py-3 rounded-lg flex items-center">
              <FaLock className="mr-2 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-gray-300 font-medium mb-2 block">Email Address</label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-4 text-red-400" />
                <input
                  type="email"
                  className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-red-800/50 text-white rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all duration-300 placeholder-gray-500"
                  placeholder="officer@firedept.gov"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-gray-300 font-medium mb-2 block">Password</label>
              <div className="relative">
                <FaLock className="absolute left-4 top-4 text-red-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full pl-12 pr-12 py-3 bg-gray-800 border border-red-800/50 text-white rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all duration-300 placeholder-gray-500"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-4 top-4 text-red-400 hover:text-red-300 transition-colors duration-300"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="w-4 h-4 text-red-600 rounded focus:ring-red-500 bg-gray-800 border-red-700"
                />
                <span className="text-gray-300">Remember me</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-lg text-white font-bold transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-[1.02] active:scale-[0.98] ${
                isLoading
                  ? "bg-gradient-to-r from-red-800 to-red-700 cursor-not-allowed"
                  : "bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 shadow-lg hover:shadow-red-900/50"
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  {activeTab === "login" ? "Authenticating..." : "Admin Access..."}
                </>
              ) : (
                <>
                  {activeTab === "login" ? "Sign In" : "Admin Login"}
                  <FaArrowRight />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
