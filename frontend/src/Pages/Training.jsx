import React from 'react';

const Training = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Training</h1>
            <p className="text-xl opacity-90">Training programs and courses</p>
          </div>
        </div>
      </section>
      
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Training Programs</h2>
            <p className="text-gray-600">
              Information about our training and certification programs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Training;