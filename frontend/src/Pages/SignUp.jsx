import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaUser, FaLock, FaPhone, FaCheckCircle } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function SignUp() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    stationName: "",
    badgeNumber: "",
    email: "",
    phoneNumber: "",
    stationCode: "",
    city: "",
    password: "",
    confirmPassword: "",
    rank: "Firefighter",
    acceptTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  const ranks = [
    "Probationary Firefighter",
    "Firefighter",
    "Driver/Engineer",
    "Lieutenant",
    "Captain",
    "Battalion Chief",
    "Assistant Chief",
    "Fire Chief",
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    setServerError("");
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = ["firstName", "lastName", "email", "password", "confirmPassword", "badgeNumber", "stationCode"];
    requiredFields.forEach((field) => {
      if (!formData[field]) newErrors[field] = "This field is required";
    });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) newErrors.email = "Enter a valid email";

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if (formData.password) {
      if (!passwordRegex.test(formData.password)) newErrors.password = "Password must have uppercase, lowercase, number & special char";
      else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.acceptTerms) newErrors.acceptTerms = "Accept terms to continue";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(""); 
    setSuccessMessage(""); 
    setIsLoading(true);

    if (!validateForm()) { 
      setIsLoading(false); 
      return; 
    }

    try {
      const res = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) { 
        setServerError(data.error || "Signup failed"); 
        setIsLoading(false); 
        return; 
      }

      setSuccessMessage(data.message || "Registration successful. Pending approval.");
      setIsLoading(false);

      // Redirect to login after 5 seconds
      setTimeout(() => { navigate("/login"); }, 5000);
    } catch (err) {
      setServerError("Server error. Try later.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-red-900 to-gray-800 px-4 py-8">
      <div className="max-w-3xl w-full bg-gray-800 rounded-2xl shadow-2xl p-8 relative border border-gray-700">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">FireRescue Sign Up</h2>
        {successMessage && <div className="flex items-center bg-green-600 text-white p-3 rounded mb-4"><FaCheckCircle className="mr-2" /> {successMessage}</div>}
        {serverError && <div className="flex items-center bg-red-700 text-white p-3 rounded mb-4"><FaLock className="mr-2" /> {serverError}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* First Name & Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold">First Name</label>
              <div className="flex items-center bg-gray-700 rounded-md px-3 py-2 mt-1">
                <FaUser className="text-gray-400 mr-2" />
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="bg-gray-700 text-white w-full outline-none" placeholder="John" />
              </div>
              {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
            </div>
            <div>
              <label className="text-white font-semibold">Last Name</label>
              <div className="flex items-center bg-gray-700 rounded-md px-3 py-2 mt-1">
                <FaUser className="text-gray-400 mr-2" />
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="bg-gray-700 text-white w-full outline-none" placeholder="Doe" />
              </div>
              {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-white font-semibold">Email</label>
            <div className="flex items-center bg-gray-700 rounded-md px-3 py-2 mt-1">
              <MdEmail className="text-gray-400 mr-2" />
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="bg-gray-700 text-white w-full outline-none" placeholder="john@example.com" />
            </div>
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Password & Confirm Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold">Password</label>
              <div className="flex items-center bg-gray-700 rounded-md px-3 py-2 mt-1">
                <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} className="bg-gray-700 text-white w-full outline-none" placeholder="Enter password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="ml-2 text-gray-400">{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>
            <div>
              <label className="text-white font-semibold">Confirm Password</label>
              <div className="flex items-center bg-gray-700 rounded-md px-3 py-2 mt-1">
                <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="bg-gray-700 text-white w-full outline-none" placeholder="Confirm password" />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="ml-2 text-gray-400">{showConfirmPassword ? <FaEyeSlash /> : <FaEye />}</button>
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
            </div>
          </div>

          {/* Badge Number & Station Code */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold">Badge Number</label>
              <input type="text" name="badgeNumber" value={formData.badgeNumber} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-md bg-gray-700 text-white outline-none" placeholder="1234" />
              {errors.badgeNumber && <p className="text-red-500 text-sm mt-1">{errors.badgeNumber}</p>}
            </div>
            <div>
              <label className="text-white font-semibold">Station Code</label>
              <input type="text" name="stationCode" value={formData.stationCode} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-md bg-gray-700 text-white outline-none" placeholder="ABC12" />
              {errors.stationCode && <p className="text-red-500 text-sm mt-1">{errors.stationCode}</p>}
            </div>
          </div>

          {/* Phone & Rank */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold">Phone Number</label>
              <div className="flex items-center bg-gray-700 rounded-md px-3 py-2 mt-1">
                <FaPhone className="text-gray-400 mr-2" />
                <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="bg-gray-700 text-white w-full outline-none" placeholder="+1234567890" />
              </div>
            </div>
            <div>
              <label className="text-white font-semibold">Rank</label>
              <select name="rank" value={formData.rank} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-md bg-gray-700 text-white outline-none">
                {ranks.map((r, i) => <option key={i} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          {/* Terms */}
          <div className="flex items-center mt-4">
            <input type="checkbox" name="acceptTerms" checked={formData.acceptTerms} onChange={handleChange} className="mr-2" />
            <label className="text-white text-sm">I accept the terms and conditions</label>
          </div>
          {errors.acceptTerms && <p className="text-red-500 text-sm mt-1">{errors.acceptTerms}</p>}

          <button type="submit" disabled={isLoading} className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
            {isLoading ? "Submitting..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
}
