import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/imgs/firefighter-ttw.jpg)' }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="max-w-4xl mx-auto">
            {/* Emergency Badge */}
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-red-600/90 backdrop-blur-sm border border-red-400/50 mb-8 shadow-lg">
              <span className="w-3 h-3 bg-red-400 rounded-full animate-pulse mr-3"></span>
              <span className="text-lg font-bold tracking-wide">24/7 EMERGENCY SERVICES</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight tracking-tight">
              PROTECTING
              <span className="block text-red-400 bg-gradient-to-r from-red-400 to-red-300 bg-clip-text text-transparent">
                OUR COMMUNITY
              </span>
            </h1>
            
            {/* Subheading */}
            <p className="text-xl md:text-2xl lg:text-3xl mb-10 opacity-95 max-w-3xl mx-auto leading-relaxed font-light">
              Professional fire rescue services dedicated to saving lives, protecting property, 
              and ensuring community safety through rapid emergency response.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link
                to="/contact"
                className="group bg-red-600 text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-600/30 flex items-center border-2 border-red-500"
              >
                <svg className="w-6 h-6 mr-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                REPORT EMERGENCY
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link
                to="/about"
                className="group border-2 border-white/80 text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm bg-white/10"
              >
                LEARN ABOUT US
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-3xl mx-auto backdrop-blur-md bg-white/10 rounded-2xl p-8 border border-white/20">
              {[
                { number: '24/7', label: 'Emergency Response', icon: '🕒' },
                { number: '<5min', label: 'Avg Response Time', icon: '⚡' },
                { number: '50+', label: 'Certified Professionals', icon: '👨‍🚒' },
                { number: '15+', label: 'Years of Service', icon: '⭐' }
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="text-3xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-black text-red-400 mb-1">{stat.number}</div>
                  <div className="text-sm font-medium opacity-90 tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center">
            <span className="text-white text-sm font-medium mb-2">Scroll Down</span>
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-100 text-red-600 font-semibold text-sm mb-6">
              OUR SERVICES
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
              Professional <span className="text-red-600">Emergency</span> Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive emergency response and prevention services delivered by highly trained professionals 
              using state-of-the-art equipment and advanced techniques.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {[
              { 
                icon: '🚒',
                title: 'Emergency Fire Response', 
                description: 'Immediate 24/7 fire suppression and rescue operations with advanced apparatus and trained personnel.',
                features: ['Rapid Deployment Teams', 'Advanced Fire Apparatus', 'Structural Firefighting'],
                link: '/services/emergency-response',
                color: 'red'
              },
              { 
                icon: '🛡️',
                title: 'Fire Prevention & Safety', 
                description: 'Comprehensive fire safety inspections, code enforcement, and community education programs.',
                features: ['Safety Inspections', 'Code Compliance', 'Public Education'],
                link: '/services/fire-prevention',
                color: 'orange'
              },
              { 
                icon: '🚑',
                title: 'Emergency Medical Services', 
                description: 'Advanced life support, paramedic response, and trauma care for medical emergencies.',
                features: ['Paramedic Response', 'ALS/BLS Services', 'Trauma Care'],
                link: '/services/medical-assistance',
                color: 'green'
              },
              { 
                icon: '⚡',
                title: 'Technical Rescue Operations', 
                description: 'Specialized rescue teams for complex situations including high-angle and confined space.',
                features: ['Technical Rescue', 'Water Operations', 'Urban Search'],
                link: '/services/rescue-operations',
                color: 'blue'
              },
              { 
                icon: '☢️',
                title: 'Hazardous Materials Response', 
                description: 'Professional hazardous materials containment and decontamination services.',
                features: ['Hazmat Response', 'Containment', 'Decontamination'],
                link: '/services/hazard-control',
                color: 'purple'
              },
              { 
                icon: '🎓',
                title: 'Professional Training', 
                description: 'Comprehensive fire service training and certification programs for professionals.',
                features: ['Certification Courses', 'Skill Development', 'Continuing Education'],
                link: '/training',
                color: 'indigo'
              }
            ].map((service, index) => (
              <div key={index} className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 overflow-hidden">
                <div className={`p-8 bg-gradient-to-br from-${service.color}-500 to-${service.color}-600 text-white relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                  <div className="relative z-10">
                    <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-black mb-3">{service.title}</h3>
                    <p className="opacity-95 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700 font-medium">
                        <svg className={`w-5 h-5 text-${service.color}-500 mr-3 flex-shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={service.link}
                    className={`inline-flex items-center font-bold text-${service.color}-600 hover:text-${service.color}-700 transition-all duration-300 group-hover:translate-x-2`}
                  >
                    Explore Service
                    <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="relative bg-gradient-to-r from-red-600 via-red-700 to-red-800 text-white py-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
              READY FOR <span className="text-yellow-300">ANY EMERGENCY</span>
            </h2>
            <p className="text-xl md:text-2xl mb-10 opacity-95 font-light">
              Our highly trained professionals are always prepared to respond with speed, expertise, and compassion.
            </p>
            
            <div className="flex flex-col lg:flex-row gap-6 justify-center items-center mb-12">
              <a
                href="tel:911"
                className="group bg-white text-red-600 px-12 py-6 rounded-2xl font-black text-2xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-white/20 flex items-center border-4 border-yellow-300 animate-pulse"
              >
                <svg className="w-8 h-8 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                EMERGENCY: CALL 911
              </a>
              <a
                href="tel:5551234567"
                className="group border-4 border-white text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-white hover:text-red-600 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm bg-white/10"
              >
                NON-EMERGENCY: (555) 123-4567
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-lg">
              {[
                { text: 'IMMEDIATE RESPONSE', subtext: 'Under 5 minutes average', icon: '⚡' },
                { text: 'CERTIFIED PROFESSIONALS', subtext: 'Highly trained & experienced', icon: '🎓' },
                { text: 'ADVANCED EQUIPMENT', subtext: 'State-of-the-art technology', icon: '🔧' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="text-3xl">{item.icon}</div>
                  <div className="text-left">
                    <div className="font-black text-yellow-300 text-lg">{item.text}</div>
                    <div className="opacity-90 text-sm font-medium">{item.subtext}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8">
            READY TO <span className="text-red-400">PROTECT</span> YOUR COMMUNITY?
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Join our dedicated team of professionals, participate in life-saving training programs, 
            or discover how we can help enhance safety in your community.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/contact"
              className="group bg-red-600 text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-red-500 flex items-center justify-center"
            >
              CONTACT US TODAY
              <svg className="w-6 h-6 ml-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            <Link
              to="/training"
              className="group border-2 border-gray-600 text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm bg-white/5 flex items-center justify-center"
            >
              VIEW TRAINING PROGRAMS
              <svg className="w-6 h-6 ml-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;