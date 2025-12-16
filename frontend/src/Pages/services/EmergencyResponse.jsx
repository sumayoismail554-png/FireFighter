import React from 'react';
import { Link } from 'react-router-dom';

const EmergencyResponse = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Emergency Response</h1>
            <p className="text-xl opacity-90">24/7 rapid emergency response services</p>
          </div>
        </div>
      </section>
      
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Emergency Response Services</h2>
            <p className="text-gray-600 mb-6">
              Our emergency response teams are available 24/7 to handle any crisis situation 
              with rapid deployment and professional expertise. We maintain constant readiness 
              to ensure the safety and protection of our community.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-bold text-red-800 mb-2">Response Time</h3>
                <p>Average 5-minute response in urban areas</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-bold text-red-800 mb-2">Availability</h3>
                <p>24/7/365 emergency coverage</p>
              </div>
            </div>

            <div className="text-center">
              <Link
                to="/contact"
                className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors inline-block"
              >
                Contact Emergency Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EmergencyResponse;