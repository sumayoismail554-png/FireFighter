import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[70vh] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/imgs/firefighter-mission.jpg)' }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About Our Mission
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Dedicated to protecting lives, property, and the environment through professional emergency services
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Mission */}
            <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-8 shadow-lg border border-red-100">
              <div className="text-red-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                To provide rapid, professional, and compassionate emergency response services that save lives, 
                protect property, and preserve the environment. We are committed to serving our community with 
                excellence, integrity, and unwavering dedication.
              </p>
              <ul className="space-y-3">
                {[
                  'Save lives through immediate emergency response',
                  'Protect property from fire and disaster',
                  'Educate the community on safety practices',
                  'Maintain the highest professional standards'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border border-blue-100">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                To be the leading emergency service provider recognized for excellence in fire suppression, 
                rescue operations, and community safety education. We envision a community where every resident 
                feels safe, protected, and empowered with life-saving knowledge.
              </p>
              <ul className="space-y-3">
                {[
                  'Zero preventable fire-related deaths',
                  'Community-wide safety awareness',
                  'Continuous professional development',
                  'Innovative emergency response solutions'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section with Background Image */}
      <section className="relative py-24 bg-gray-900 text-white">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: 'url(/imgs/impact.jpg)' }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our Community Impact
            </h2>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Transforming emergency response through dedication, innovation, and community partnership
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                number: '15,000+', 
                label: 'Emergency Calls Responded', 
                description: 'Professional response to critical situations',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                )
              },
              { 
                number: '1,200+', 
                label: 'Lives Saved', 
                description: 'Direct impact on community safety and wellbeing',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                )
              },
              { 
                number: '500+', 
                label: 'Properties Protected', 
                description: 'Safeguarding homes and businesses from disaster',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                )
              },
              { 
                number: '10,000+', 
                label: 'Community Members Trained', 
                description: 'Empowering residents with life-saving skills',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  </svg>
                )
              }
            ].map((stat, index) => (
              <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-red-400 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2 text-white">{stat.number}</div>
                <div className="text-lg font-semibold mb-2 text-white">{stat.label}</div>
                <div className="text-sm opacity-80">{stat.description}</div>
              </div>
            ))}
          </div>

          {/* Additional Impact Metrics */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { value: '99%', label: 'Response Rate Satisfaction' },
              { value: '<5min', label: 'Average Emergency Response Time' },
              { value: '24/7', label: 'Service Availability' }
            ].map((metric, index) => (
              <div key={index} className="bg-red-600/20 backdrop-blur-sm rounded-xl p-6 border border-red-400/30">
                <div className="text-2xl md:text-3xl font-bold text-red-300 mb-2">{metric.value}</div>
                <div className="text-white font-medium">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History & Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Heritage & Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built on a foundation of trust, expertise, and community service for over 15 years
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* History */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our History</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-red-100 text-red-600 rounded-full p-3 flex-shrink-0">
                    <span className="font-bold">2008</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Foundation Established</h4>
                    <p className="text-gray-600">
                      Founded with a commitment to serve the community with professional emergency response services.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-red-100 text-red-600 rounded-full p-3 flex-shrink-0">
                    <span className="font-bold">2012</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Advanced Training Center</h4>
                    <p className="text-gray-600">
                      Established state-of-the-art training facilities for continuous professional development.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-red-100 text-red-600 rounded-full p-3 flex-shrink-0">
                    <span className="font-bold">2018</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Community Outreach</h4>
                    <p className="text-gray-600">
                      Expanded services to include comprehensive community safety education programs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-red-100 text-red-600 rounded-full p-3 flex-shrink-0">
                    <span className="font-bold">2023</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Modern Equipment</h4>
                    <p className="text-gray-600">
                      Upgraded to advanced firefighting and rescue equipment for enhanced emergency response.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Values */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Core Values</h3>
              <div className="space-y-6">
                {[
                  {
                    icon: '💪',
                    title: 'Courage',
                    description: 'Facing danger with bravery while ensuring the safety of our community and team.'
                  },
                  {
                    icon: '🤝',
                    title: 'Integrity',
                    description: 'Maintaining the highest ethical standards in all our operations and interactions.'
                  },
                  {
                    icon: '🏃',
                    title: 'Excellence',
                    description: 'Striving for the highest quality in emergency response and community service.'
                  },
                  {
                    icon: '❤️',
                    title: 'Compassion',
                    description: 'Showing empathy and care for those we serve during their most vulnerable moments.'
                  },
                  {
                    icon: '🌐',
                    title: 'Community',
                    description: 'Building strong relationships and working collaboratively with the people we serve.'
                  }
                ].map((value, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="text-2xl flex-shrink-0">{value.icon}</div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{value.title}</h4>
                      <p className="text-gray-600 text-sm">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Commitment Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Meet Our Dedicated Team
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our team consists of highly trained and certified professionals who are committed to 
                serving our community 24/7. Each member undergoes rigorous training and continuous 
                education to maintain the highest standards of emergency response.
              </p>
              <div className="space-y-4">
                {[
                  'State-certified firefighters and paramedics',
                  'Advanced technical rescue specialists',
                  'Hazardous materials response teams',
                  'Community safety educators',
                  'Emergency dispatchers and support staff'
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
                  to="/team"
                  className="inline-flex items-center bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-200"
                >
                  Meet Our Team
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Commitment</h3>
              <div className="space-y-6">
                {[
                  {
                    title: '24/7 Availability',
                    description: 'Always ready to respond to emergencies, day or night.'
                  },
                  {
                    title: 'Rapid Response',
                    description: 'Average response time under 5 minutes for emergencies.'
                  },
                  {
                    title: 'Continuous Training',
                    description: 'Ongoing professional development and skill enhancement.'
                  },
                  {
                    title: 'Community Partnership',
                    description: 'Working closely with residents and local organizations.'
                  }
                ].map((commitment, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-red-100 text-red-600 rounded-full p-2 flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{commitment.title}</h4>
                      <p className="text-gray-600 text-sm">{commitment.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Learn More?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover how we can work together to create a safer community for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-red-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-200"
            >
              Contact Us
            </Link>
            <Link
              to="/services"
              className="border-2 border-gray-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors duration-200"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;