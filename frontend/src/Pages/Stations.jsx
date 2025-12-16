import React from 'react';
import { Link } from 'react-router-dom';

const Stations = () => {
  const stations = [
    {
      id: 1,
      name: "Central Fire Station",
      address: "123 Main Street, Downtown",
      district: "Central District",
      established: "2008",
      personnel: "25 Firefighters",
      equipment: ["2 Fire Engines", "1 Ladder Truck", "1 Rescue Unit", "1 Ambulance"],
      services: ["Fire Suppression", "EMS", "Technical Rescue", "HazMat Response"],
      contact: "(555) 123-4001",
      responseTime: "2-3 minutes",
      image: "/imgs/stations/central.jpg",
      features: ["24/7 Operations", "Training Facility", "Community Room", "Modern Apparatus"]
    },
    {
      id: 2,
      name: "Northside Fire Station",
      address: "456 Oak Avenue, Northside",
      district: "Northern District",
      established: "2012",
      personnel: "18 Firefighters",
      equipment: ["1 Fire Engine", "1 Ladder Truck", "1 Ambulance"],
      services: ["Fire Suppression", "EMS", "Vehicle Extrication"],
      contact: "(555) 123-4002",
      responseTime: "3-4 minutes",
      image: "/imgs/stations/northside.jpg",
      features: ["24/7 Operations", "Paramedic Unit", "Quick Response Vehicle"]
    },
    {
      id: 3,
      name: "Southside Fire Station",
      address: "789 Pine Road, Southside",
      district: "Southern District",
      established: "2015",
      personnel: "20 Firefighters",
      equipment: ["2 Fire Engines", "1 Water Tender", "1 Ambulance"],
      services: ["Fire Suppression", "EMS", "Wildland Interface"],
      contact: "(555) 123-4003",
      responseTime: "4-5 minutes",
      image: "/imgs/stations/southside.jpg",
      features: ["24/7 Operations", "Water Rescue Team", "Brush Fire Unit"]
    },
    {
      id: 4,
      name: "Eastside Fire Station",
      address: "321 Elm Street, Eastside",
      district: "Eastern District",
      established: "2018",
      personnel: "16 Firefighters",
      equipment: ["1 Fire Engine", "1 Rescue Unit", "1 Ambulance"],
      services: ["Fire Suppression", "EMS", "Industrial Response"],
      contact: "(555) 123-4004",
      responseTime: "3-4 minutes",
      image: "/imgs/stations/eastside.jpg",
      features: ["24/7 Operations", "Industrial Response Team", "Decontamination Unit"]
    },
    {
      id: 5,
      name: "Westside Fire Station",
      address: "654 Maple Drive, Westside",
      district: "Western District",
      established: "2020",
      personnel: "22 Firefighters",
      equipment: ["2 Fire Engines", "1 Ladder Truck", "1 HazMat Unit"],
      services: ["Fire Suppression", "EMS", "HazMat Response", "Technical Rescue"],
      contact: "(555) 123-4005",
      responseTime: "2-3 minutes",
      image: "/imgs/stations/westside.jpg",
      features: ["24/7 Operations", "HazMat Team", "Technical Rescue Squad"]
    },
    {
      id: 6,
      name: "Airport Fire Station",
      address: "900 Airport Way, International Airport",
      district: "Airport District",
      established: "2010",
      personnel: "30 Firefighters",
      equipment: ["3 ARFF Vehicles", "2 Fire Engines", "1 Rescue Unit"],
      services: ["Aircraft Rescue", "Fire Suppression", "EMS", "Specialized Rescue"],
      contact: "(555) 123-4006",
      responseTime: "1-2 minutes",
      image: "/imgs/stations/airport.jpg",
      features: ["ARFF Certified", "24/7 Operations", "Advanced Foam Systems"]
    }
  ];

  const equipmentTypes = [
    {
      name: "Fire Engines",
      count: "12 Units",
      description: "Primary response vehicles equipped with water tanks, pumps, and firefighting equipment",
      icon: "🚒"
    },
    {
      name: "Ladder Trucks",
      count: "5 Units",
      description: "Aerial apparatus for high-rise fires and technical rescue operations",
      icon: "🪜"
    },
    {
      name: "Ambulances",
      count: "8 Units",
      description: "Advanced life support units staffed by paramedics and EMTs",
      icon: "🚑"
    },
    {
      name: "Specialized Units",
      count: "6 Units",
      description: "HazMat, technical rescue, water tender, and other specialized apparatus",
      icon: "⚡"
    }
  ];

  const coverageStats = [
    { metric: "98%", label: "Coverage Area" },
    { metric: "<5min", label: "Average Response Time" },
    { metric: "24/7", label: "Service Availability" },
    { metric: "6", label: "Strategic Stations" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[60vh] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/imgs/fireman.jpg)' }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our Stations
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Strategic fire stations providing comprehensive emergency coverage across our community
            </p>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {coverageStats.map((stat, index) => (
                <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <div className="text-2xl md:text-3xl font-bold">{stat.metric}</div>
                  <div className="text-sm opacity-90">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-200"
              >
                Request Station Tour
              </Link>
              <a
                href="#stations"
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors duration-200"
              >
                View Stations
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Fleet & Equipment
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              State-of-the-art apparatus and equipment ensuring rapid and effective emergency response
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {equipmentTypes.map((equipment, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-4xl mb-4 text-red-500">
                  {equipment.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{equipment.name}</h3>
                <div className="bg-red-100 text-red-700 rounded-lg px-3 py-1 text-sm font-semibold mb-3 inline-block">
                  {equipment.count}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{equipment.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stations Grid */}
      <section id="stations" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Station Locations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Strategically located stations providing comprehensive coverage and rapid response times
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {stations.map((station) => (
              <div key={station.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                {/* Station Image Placeholder */}
                <div className="h-48 bg-gradient-to-r from-red-500 to-red-600 relative">
                  <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
                    <div className="text-white text-2xl font-bold">Station {station.id}</div>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                    <span className="text-sm font-semibold text-gray-700">{station.responseTime}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-red-600 text-white rounded-lg px-3 py-1">
                    <span className="text-sm font-semibold">Est. {station.established}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{station.name}</h3>
                  <p className="text-red-600 font-semibold mb-3">{station.district}</p>
                  
                  <div className="mb-4">
                    <div className="flex items-start space-x-2 mb-2">
                      <svg className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <p className="text-gray-600 text-sm">{station.address}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <p className="text-gray-600 text-sm">{station.contact}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Personnel & Equipment</h4>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                        {station.personnel}
                      </span>
                      {station.equipment.map((item, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Services Provided</h4>
                    <div className="flex flex-wrap gap-1">
                      {station.services.map((service, index) => (
                        <span key={index} className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Station Features</h4>
                    <div className="flex flex-wrap gap-1">
                      {station.features.map((feature, index) => (
                        <span key={index} className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Strategic Coverage Map
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our six strategically located fire stations provide comprehensive coverage 
                across the entire community, ensuring rapid response times to all emergencies.
              </p>
              <div className="space-y-4">
                {[
                  "98% of residential areas covered within 5-minute response time",
                  "100% of commercial and industrial zones covered",
                  "Specialized stations for airport and industrial areas",
                  "24/7 staffing at all locations"
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-200"
                >
                  Request Station Tour
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Coverage Map Placeholder */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 shadow-lg border border-red-100">
              <div className="bg-white rounded-xl p-6 text-center">
                <div className="text-4xl mb-4">🗺️</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Interactive Coverage Map</h3>
                <p className="text-gray-600 mb-4">
                  View our station locations and response coverage areas in detail
                </p>
                <div className="bg-gray-100 rounded-lg p-4 mb-4">
                  <div className="text-sm text-gray-600">
                    Map visualization showing all 6 stations and their coverage radii
                  </div>
                </div>
                <button className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  View Full Map
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Response Stats */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Station Performance
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Delivering exceptional emergency response services through strategic station placement and advanced equipment
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '15,000+', label: 'Annual Responses', icon: '📞' },
              { number: '<5min', label: 'Avg Response Time', icon: '⚡' },
              { number: '120+', label: 'Trained Professionals', icon: '👨‍🚒' },
              { number: '31', label: 'Apparatus Fleet', icon: '🚒' }
            ].map((stat, index) => (
              <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-4xl mb-4">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Emergency Assistance?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Our stations are staffed 24/7 and ready to respond to any emergency in our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:911"
              className="bg-red-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-200"
            >
              Emergency: Call 911
            </a>
            <Link
              to="/contact"
              className="border-2 border-gray-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors duration-200"
            >
              Non-Emergency Contact
            </Link>
          </div>
          <div className="mt-8 text-sm text-gray-400">
            <p>All stations operate 24 hours a day, 7 days a week, 365 days a year</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Stations;