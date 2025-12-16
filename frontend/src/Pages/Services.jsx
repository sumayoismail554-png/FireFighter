import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      title: 'Emergency Response',
      description: '24/7 emergency response with rapid deployment teams and advanced equipment.',
      features: ['5-minute average response time', 'Advanced life support', 'Hazard assessment'],
      link: '/services/emergency-response',
      color: 'red'
    },
    {
      title: 'Fire Prevention',
      description: 'Comprehensive fire safety inspections and prevention programs for communities.',
      features: ['Safety inspections', 'Fire safety education', 'Risk assessment'],
      link: '/services/fire-prevention',
      color: 'orange'
    },
    {
      title: 'Rescue Operations',
      description: 'Specialized rescue teams for various emergency situations and environments.',
      features: ['Urban search & rescue', 'Water rescue', 'Technical rescue'],
      link: '/services/rescue-operations',
      color: 'blue'
    },
    {
      title: 'Medical Assistance',
      description: 'Advanced life support and emergency medical services by certified professionals.',
      features: ['Paramedic services', 'First aid training', 'Medical transport'],
      link: '/services/medical-assistance',
      color: 'green'
    },
    {
      title: 'Hazard Control',
      description: 'Expert handling of hazardous materials and dangerous situations.',
      features: ['Chemical spill response', 'Radiation control', 'Environmental protection'],
      link: '/services/hazard-control',
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Comprehensive emergency response and prevention services to keep our community safe
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className={`bg-${service.color}-600 p-6 text-white`}>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <div className={`w-2 h-2 bg-${service.color}-500 rounded-full mr-3`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={service.link}
                    className={`inline-flex items-center justify-center w-full bg-${service.color}-600 text-white py-2 px-4 rounded-lg hover:bg-${service.color}-700 transition-colors duration-200 font-semibold`}
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;