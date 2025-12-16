import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (dropdown) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  const closeDropdowns = () => {
    setOpenDropdown(null);
    setIsOpen(false);
  };

  const isLoggedIn = !!localStorage.getItem("authToken");

  const servicesItems = [
    { name: "Emergency Response", path: "/services/emergency-response" }
  ];

  const resourcesItems = [
    { name: "Safety Guidelines", path: "/resources" },
    { name: "Emergency Protocols", path: "/resources#protocols" }
  ];

  const DropdownMenu = ({ items, isOpen }) => (
    <div className={`absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-50 border border-gray-100 transition-all duration-300 ${
      isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
    }`}>
      {items.map((item, index) => (
        <Link key={index} to={item.path} className="block px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors duration-200 border-b border-gray-100 last:border-b-0" onClick={closeDropdowns}>
          {item.name}
        </Link>
      ))}
    </div>
  );

  const MobileDropdownMenu = ({ items, isOpen }) => (
    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
      <div className="px-2 pt-2 pb-3 space-y-1">
        {items.map((item, index) => (
          <Link key={index} to={item.path} className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors duration-200" onClick={closeDropdowns}>
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center" onClick={closeDropdowns}>
              <img src="/imgs/images-logo.png" alt="FireRescue Logo" className="h-12 w-auto" />
              <span className="ml-3 text-2xl font-bold text-gray-900">FireRescue</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            <Link to="/" className="text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 hover:bg-gray-50">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 hover:bg-gray-50">About</Link>

            {/* Services Dropdown */}
            <div className="relative">
              <button onClick={() => toggleDropdown('services')} className="text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 hover:bg-gray-50 flex items-center">
                Services
                <svg className={`ml-1 w-4 h-4 transition-transform duration-200 ${openDropdown === 'services' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <DropdownMenu items={servicesItems} isOpen={openDropdown === 'services'} />
            </div>

            <Link to="/stations" className="text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 hover:bg-gray-50">Stations</Link>

            {/* Resources Dropdown */}
            <div className="relative">
              <button onClick={() => toggleDropdown('resources')} className="text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 hover:bg-gray-50 flex items-center">
                Resources
                <svg className={`ml-1 w-4 h-4 transition-transform duration-200 ${openDropdown === 'resources' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <DropdownMenu items={resourcesItems} isOpen={openDropdown === 'resources'} />
            </div>

            <Link to="/training" className="text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 hover:bg-gray-50">Training</Link>
            <Link to="/contact" className="text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 hover:bg-gray-50">Contact</Link>
          </div>

          {/* Login / SignUp Buttons - UPDATED DESIGN */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link 
              to="/login" 
              className="px-6 py-2.5 text-sm font-semibold text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:text-red-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors duration-200" aria-label="Main menu">
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100 pb-4' : 'max-h-0 opacity-0'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-50 rounded-lg mt-2">
            <Link to="/" className="block px-4 py-3 text-base font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg" onClick={closeDropdowns}>Home</Link>
            <Link to="/about" className="block px-4 py-3 text-base font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg" onClick={closeDropdowns}>About</Link>

            {/* Mobile Services */}
            <button onClick={() => toggleDropdown('mobile-services')} className="w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg flex justify-between items-center">
              Services
            </button>
            <MobileDropdownMenu items={servicesItems} isOpen={openDropdown === 'mobile-services'} />

            <Link to="/stations" className="block px-4 py-3 text-base font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg" onClick={closeDropdowns}>Stations</Link>

            {/* Mobile Resources */}
            <button onClick={() => toggleDropdown('mobile-resources')} className="w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg flex justify-between items-center">
              Resources
            </button>
            <MobileDropdownMenu items={resourcesItems} isOpen={openDropdown === 'mobile-resources'} />

            <Link to="/training" className="block px-4 py-3 text-base font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg" onClick={closeDropdowns}>Training</Link>
            <Link to="/contact" className="block px-4 py-3 text-base font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg" onClick={closeDropdowns}>Contact</Link>

            {/* Mobile Login / SignUp - UPDATED DESIGN */}
            <Link 
              to="/login" 
              className="block px-4 py-3.5 text-base font-semibold text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 text-center transition-all duration-200 mt-2" 
              onClick={closeDropdowns}
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="block px-4 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 rounded-lg hover:from-red-700 hover:to-red-800 text-center shadow-md transition-all duration-200 mt-2" 
              onClick={closeDropdowns}
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;