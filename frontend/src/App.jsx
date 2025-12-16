import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Faq from "./Pages/Faq";
import Contact from "./Pages/Contact";
import Stations from "./Pages/Stations";
import Resources from "./Pages/Resources";
import Training from "./Pages/Training";

// Services
import EmergencyResponse from "./Pages/services/EmergencyResponse";
import FirePrevention from "./Pages/services/FirePrevention";
import RescueOperations from "./Pages/services/RescueOperations";
import MedicalAssistance from "./Pages/services/MedicalAssistance";
import HazardControl from "./Pages/services/HazardControl";

// Auth
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";

// Dashboards
import OperationsDashboard from "./Dashboards/OperationsDashboard";
import TrainingDashboard from "./Dashboards/TrainingDashboard";

// PUBLIC LAYOUT
const WithLayout = ({ children }) => (
  <>
    <Navbar />
    <main className="min-h-screen">{children}</main>
    <Footer />
  </>
);

// 404 PAGE
const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Page not found</p>
      <Link
        to="/"
        className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
      >
        Go Back Home
      </Link>
    </div>
  </div>
);

// 403 PAGE
const Forbidden = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <h1 className="text-6xl font-bold text-gray-900 mb-4">403</h1>
      <p className="text-xl text-gray-600 mb-8">You do not have access to this page.</p>
      <Link
        to="/"
        className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
      >
        Go Back Home
      </Link>
    </div>
  </div>
);

// APP
function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<WithLayout><Home /></WithLayout>} />
        <Route path="/about" element={<WithLayout><About /></WithLayout>} />
        <Route path="/faq" element={<WithLayout><Faq /></WithLayout>} />
        <Route path="/contact" element={<WithLayout><Contact /></WithLayout>} />
        <Route path="/stations" element={<WithLayout><Stations /></WithLayout>} />
        <Route path="/resources" element={<WithLayout><Resources /></WithLayout>} />
        <Route path="/training" element={<WithLayout><Training /></WithLayout>} />

        {/* Services */}
        <Route path="/services/emergency-response" element={<WithLayout><EmergencyResponse /></WithLayout>} />
        <Route path="/services/fire-prevention" element={<WithLayout><FirePrevention /></WithLayout>} />
        <Route path="/services/rescue-operations" element={<WithLayout><RescueOperations /></WithLayout>} />
        <Route path="/services/medical-assistance" element={<WithLayout><MedicalAssistance /></WithLayout>} />
        <Route path="/services/hazard-control" element={<WithLayout><HazardControl /></WithLayout>} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<SignUp />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard/operationsdashboard" element={
          <ProtectedRoute>
            <OperationsDashboard /> {/* No sidebar */}
          </ProtectedRoute>
        } />

        <Route path="/dashboard/trainingdashboard" element={
          <ProtectedRoute adminOnly={true}>
            <TrainingDashboard /> {/* No sidebar */}
          </ProtectedRoute>
        } />

        {/* 403 & 404 */}
        <Route path="/403" element={<Forbidden />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
