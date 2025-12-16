import React, { useState } from 'react';
import { 
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, 
  FaAmbulance, FaFireExtinguisher, FaPaperPlane, 
  FaCheckCircle, FaExclamationTriangle 
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/contact', { // Your Flask backend URL
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to send message. Please try again.');
      }

      setIsLoading(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });

      setTimeout(() => setIsSubmitted(false), 5000); // hide success after 5s
    } catch (error) {
      setIsLoading(false);
      setErrorMessage(error.message || 'Something went wrong.');
    }
  };

  const emergencyContacts = [
    { icon: <FaAmbulance />, title: 'Medical Emergency', number: '911', description: 'Immediate medical assistance' },
    { icon: <FaFireExtinguisher />, title: 'Fire Emergency', number: '911', description: 'Report fire incidents' },
    { icon: <FaExclamationTriangle />, title: 'Poison Control', number: '1-800-222-1222', description: '24/7 poison assistance' },
    { icon: <FaPhone />, title: 'Non-Emergency', number: '(555) 123-4567', description: 'Administrative inquiries' }
  ];

  const departments = [
    { name: 'Fire Prevention', email: 'prevention@firedept.org', phone: '(555) 234-5678' },
    { name: 'Training Academy', email: 'training@firedept.org', phone: '(555) 345-6789' },
    { name: 'Public Relations', email: 'pr@firedept.org', phone: '(555) 456-7890' },
    { name: 'Volunteer Services', email: 'volunteer@firedept.org', phone: '(555) 567-8901' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-600 via-red-700 to-red-800 text-white py-24">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Contact Fire Department</h1>
          <p className="text-xl md:text-2xl opacity-95 max-w-3xl mx-auto">
            Reach out to our dedicated team of firefighters and emergency responders
          </p>
        </div>
      </section>

      {/* Emergency Alert Banner */}
      <div className="bg-red-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex items-center justify-center gap-3">
          <FaExclamationTriangle className="text-xl animate-pulse" />
          <p className="font-bold text-lg">
            FOR LIFE-THREATENING EMERGENCIES, DIAL <span className="underline">911</span> IMMEDIATELY
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column */}
          <div className="lg:col-span-1 space-y-8">

            {/* Emergency Contacts Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-l-4 border-red-600">
              <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3">
                <FaAmbulance className="text-red-600" />
                Emergency Contacts
              </h2>
              <div className="space-y-6">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
                    <div className="text-red-600 text-xl mt-1">{contact.icon}</div>
                    <div>
                      <h3 className="font-bold text-gray-800">{contact.title}</h3>
                      <p className="text-2xl font-bold text-red-700 my-1">{contact.number}</p>
                      <p className="text-gray-600 text-sm">{contact.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Contacts */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Department Contacts</h2>
              <div className="space-y-6">
                {departments.map((dept, index) => (
                  <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                    <h3 className="font-bold text-gray-800 mb-2">{dept.name}</h3>
                    <p className="flex items-center gap-2 text-gray-600"><FaPhone className="text-red-600" />{dept.phone}</p>
                    <p className="flex items-center gap-2 text-gray-600"><FaEnvelope className="text-red-600" />{dept.email}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-3">Send Us a Message</h2>
                <p className="text-gray-600">
                  Have questions about fire safety, community programs, or need non-emergency assistance?
                  Fill out the form below and our team will get back to you within 24 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                  <FaCheckCircle className="text-5xl text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-green-800 mb-2">Message Sent Successfully!</h3>
                  <p className="text-green-600">
                    Thank you for contacting us. We'll respond to your inquiry within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {errorMessage && <p className="text-red-600 font-semibold">{errorMessage}</p>}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                      >
                        <option value="">Select a subject</option>
                        <option value="fire-safety">Fire Safety Inquiry</option>
                        <option value="training">Training Programs</option>
                        <option value="inspection">Fire Inspection Request</option>
                        <option value="volunteer">Volunteer Opportunities</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition resize-none"
                      placeholder="Please provide details about your inquiry..."
                    ></textarea>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <p className="text-sm text-gray-500">* Required fields</p>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-lg hover:from-red-700 hover:to-red-800 focus:ring-4 focus:ring-red-300 transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
                    >
                      {isLoading ? 'Sending...' : <><FaPaperPlane /> Send Message</>}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
