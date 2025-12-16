// src/Dashboards/OperationsDashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaHome,
  FaExclamationTriangle,
  FaAmbulance,
  FaClipboardList,
  FaSignOutAlt,
  FaFire,
  FaCheckCircle,
  FaClock,
  FaUserCircle,
  FaPaperPlane,
  FaMapMarkerAlt,
  FaUsers,
  FaShieldAlt,
  FaChartLine,
  FaHistory,
  FaBell,
  FaCog,
  FaSearch,
  FaFilter,
  FaChevronRight,
  FaDatabase,
  FaEye,
  FaDownload,
  FaPhoneAlt,
  FaFirstAid,
  FaTrafficLight,
  FaCarCrash,
  FaHeartbeat,
  FaRadiation,
  FaUserShield,
  FaSync,
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
  FaArrowRight,
  FaExclamationCircle
} from "react-icons/fa";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

// Custom PieChart icon component
const FaPieChart = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
    <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
  </svg>
);

// -----------------
// Theme Context
// -----------------
const ThemeContext = React.createContext();

// -----------------
// Styled Components with Theme Support
// -----------------
const StatCard = ({ title, value, icon: Icon, color, change, theme }) => (
  <div className={`relative overflow-hidden rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group ${
    theme === 'dark' 
      ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700' 
      : 'bg-gradient-to-br from-white to-gray-50 border border-gray-200'
  }`}>
    <div className="flex items-start justify-between">
      <div>
        <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          {title}
        </p>
        <p className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          {value}
        </p>
        {change && (
          <p className={`text-sm font-medium mt-2 ${change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
            {change} from yesterday
          </p>
        )}
      </div>
      <div className={`p-3 rounded-xl ${color} ${theme === 'dark' ? 'bg-opacity-20' : 'bg-opacity-10'} group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="text-2xl" />
      </div>
    </div>
    <div className={`absolute -bottom-4 -right-4 w-16 h-16 rounded-full opacity-20 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-700 to-gray-800' 
        : 'bg-gradient-to-br from-gray-100 to-gray-200'
    }`}></div>
  </div>
);

const ActivityItem = ({ activity, theme }) => (
  <div className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group ${
    theme === 'dark' 
      ? 'hover:bg-gray-800/50' 
      : 'hover:bg-gray-50'
  }`}>
    <div className={`p-3 rounded-xl group-hover:scale-105 transition-transform ${
      activity.type === 'emergency' 
        ? theme === 'dark' ? 'bg-red-900/30 text-red-400' : 'bg-red-50 text-red-600'
        : activity.type === 'unit' 
        ? theme === 'dark' ? 'bg-green-900/30 text-green-400' : 'bg-green-50 text-green-600'
        : theme === 'dark' ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600'
    }`}>
      {activity.type === 'emergency' ? <FaFire /> : 
       activity.type === 'unit' ? <FaAmbulance /> : 
       <FaPaperPlane />}
    </div>
    <div className="flex-1">
      <div className="flex items-center justify-between">
        <p className={`font-semibold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>
          {activity.title}
        </p>
        <span className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
          {activity.time}
        </span>
      </div>
      <p className={`text-sm mt-1 flex items-center gap-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
        <FaMapMarkerAlt className="text-xs" />
        {activity.location}
      </p>
    </div>
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
      activity.status === 'active' 
        ? theme === 'dark' 
          ? 'bg-red-900/30 text-red-400 border border-red-700' 
          : 'bg-gradient-to-r from-red-100 to-red-50 text-red-600 border border-red-200'
        : activity.status === 'completed'
        ? theme === 'dark'
          ? 'bg-green-900/30 text-green-400 border border-green-700'
          : 'bg-gradient-to-r from-green-100 to-green-50 text-green-600 border border-green-200'
        : theme === 'dark'
        ? 'bg-yellow-900/30 text-yellow-400 border border-yellow-700'
        : 'bg-gradient-to-r from-yellow-100 to-yellow-50 text-yellow-600 border border-yellow-200'
    }`}>
      {activity.status}
    </span>
  </div>
);

const InputField = ({ label, value, onChange, placeholder, icon: Icon, type = "text", required = true, theme }) => (
  <div className="space-y-2">
    <label className={`block text-sm font-semibold flex items-center gap-2 ${
      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
    }`}>
      {Icon && <Icon className="text-gray-500" />}
      {label}
      {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full border-2 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
        theme === 'dark'
          ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 hover:border-gray-600 focus:border-blue-500'
          : 'border-gray-200 text-gray-900 placeholder-gray-500 hover:border-gray-300 focus:border-blue-500'
      }`}
      required={required}
    />
  </div>
);

const TextareaField = ({ label, value, onChange, placeholder, rows = 4, required = true, theme }) => (
  <div className="space-y-2">
    <label className={`block text-sm font-semibold ${
      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
    }`}>
      {label}
      {required && <span className="text-red-500">*</span>}
    </label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={`w-full border-2 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none ${
        theme === 'dark'
          ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 hover:border-gray-600 focus:border-blue-500'
          : 'border-gray-200 text-gray-900 placeholder-gray-500 hover:border-gray-300 focus:border-blue-500'
      }`}
      required={required}
    />
  </div>
);

const SelectField = ({ label, value, onChange, options, icon: Icon, required = true, theme }) => (
  <div className="space-y-2">
    <label className={`block text-sm font-semibold flex items-center gap-2 ${
      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
    }`}>
      {Icon && <Icon className="text-gray-500" />}
      {label}
      {required && <span className="text-red-500">*</span>}
    </label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full border-2 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none ${
        theme === 'dark'
          ? 'bg-gray-800 border-gray-700 text-white hover:border-gray-600 focus:border-blue-500'
          : 'bg-white border-gray-200 text-gray-900 hover:border-gray-300 focus:border-blue-500'
      }`}
      required={required}
    >
      {options.map((opt, idx) => (
        <option key={idx} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

const StatusMessage = ({ message, theme }) => (
  <div className={`mb-6 rounded-2xl shadow-lg overflow-hidden animate-slideDown ${
    message.type === "success" 
      ? theme === 'dark' 
        ? "bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-800" 
        : "bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200"
      : theme === 'dark'
      ? "bg-gradient-to-r from-red-900/20 to-pink-900/20 border border-red-800"
      : "bg-gradient-to-r from-red-50 to-pink-50 border border-red-200"
  }`}>
    <div className="p-5">
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl ${
          message.type === "success" 
            ? theme === 'dark' ? "bg-green-900/40 text-green-400" : "bg-green-100 text-green-600"
            : theme === 'dark' ? "bg-red-900/40 text-red-400" : "bg-red-100 text-red-600"
        }`}>
          {message.type === "success" ? <FaCheckCircle className="text-2xl" /> : <FaExclamationCircle className="text-2xl" />}
        </div>
        <div className="flex-1">
          <p className={`text-lg font-bold ${
            message.type === "success" 
              ? theme === 'dark' ? "text-green-300" : "text-green-800"
              : theme === 'dark' ? "text-red-300" : "text-red-800"
          }`}>
            {message.text}
          </p>
          {message.details && (
            <p className={`mt-1 ${
              message.type === "success" 
                ? theme === 'dark' ? "text-green-400" : "text-green-600"
                : theme === 'dark' ? "text-red-400" : "text-red-600"
            }`}>
              {message.details}
            </p>
          )}
        </div>
      </div>
    </div>
  </div>
);

// -----------------
// Page Components
// -----------------
const OverviewPage = ({ inquiryForm, setInquiryForm, sendRequest, loading, quickStats, recentActivities, theme }) => {
  const chartData = [
    { name: 'Mon', incidents: 12, resolved: 8 },
    { name: 'Tue', incidents: 19, resolved: 15 },
    { name: 'Wed', incidents: 15, resolved: 12 },
    { name: 'Thu', incidents: 25, resolved: 20 },
    { name: 'Fri', incidents: 18, resolved: 14 },
    { name: 'Sat', incidents: 10, resolved: 7 },
    { name: 'Sun', incidents: 8, resolved: 6 },
  ];

  const pieData = [
    { name: 'Emergency', value: 35, color: theme === 'dark' ? '#DC2626' : '#EF4444' },
    { name: 'Medical', value: 25, color: theme === 'dark' ? '#059669' : '#10B981' },
    { name: 'Fire', value: 20, color: theme === 'dark' ? '#D97706' : '#F59E0B' },
    { name: 'Security', value: 15, color: theme === 'dark' ? '#7C3AED' : '#8B5CF6' },
    { name: 'Other', value: 5, color: theme === 'dark' ? '#4F46E5' : '#6366F1' },
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Active Emergencies" 
          value={quickStats.emergencies} 
          icon={FaExclamationTriangle} 
          color="text-red-500" 
          change="+12%" 
          theme={theme}
        />
        <StatCard 
          title="Units Active" 
          value={quickStats.unitsActive} 
          icon={FaAmbulance} 
          color="text-green-500" 
          change="+8%" 
          theme={theme}
        />
        <StatCard 
          title="Pending Requests" 
          value={quickStats.pending} 
          icon={FaClock} 
          color="text-yellow-500" 
          change="-3%" 
          theme={theme}
        />
        <StatCard 
          title="Resolved Cases" 
          value={quickStats.resolved} 
          icon={FaCheckCircle} 
          color="text-blue-500" 
          change="+24%" 
          theme={theme}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Line Chart */}
          <div className={`rounded-2xl border p-6 shadow-lg ${
            theme === 'dark' 
              ? 'bg-gray-800/50 border-gray-700' 
              : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-lg font-semibold flex items-center gap-2 ${
                theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
              }`}>
                <FaChartLine className="text-blue-500" />
                Incident Trends
              </h3>
              <select className={`border rounded-lg px-3 py-1 text-sm ${
                theme === 'dark'
                  ? 'bg-gray-800 border-gray-700 text-white'
                  : 'border-gray-300 bg-white text-gray-900'
              }`}>
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last quarter</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#f0f0f0'} />
                <XAxis dataKey="name" stroke={theme === 'dark' ? '#9CA3AF' : '#666'} />
                <YAxis stroke={theme === 'dark' ? '#9CA3AF' : '#666'} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: theme === 'dark' ? '#1F2937' : 'white',
                    border: `1px solid ${theme === 'dark' ? '#374151' : '#e5e7eb'}`,
                    borderRadius: '8px',
                    color: theme === 'dark' ? '#F9FAFB' : '#111827'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="incidents" 
                  stroke="#EF4444" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="resolved" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Inquiry Form */}
          <div className={`rounded-2xl border p-6 shadow-lg ${
            theme === 'dark' 
              ? 'bg-gray-800/50 border-gray-700' 
              : 'bg-white border-gray-200'
          }`}>
            <h3 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${
              theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
            }`}>
              <FaPaperPlane className="text-blue-500" />
              Submit New Inquiry
            </h3>
            <form onSubmit={e => {
              e.preventDefault();
              sendRequest("inquiry", inquiryForm, () => setInquiryForm({ 
                title: "", 
                message: "", 
                category: "General", 
                urgency: "Normal" 
              }));
            }} className="space-y-4">
              <InputField
                label="Inquiry Title"
                value={inquiryForm.title}
                onChange={(val) => setInquiryForm(prev => ({ ...prev, title: val }))}
                placeholder="Enter inquiry title"
                icon={FaClipboardList}
                theme={theme}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SelectField
                  label="Category"
                  value={inquiryForm.category}
                  onChange={(val) => setInquiryForm(prev => ({ ...prev, category: val }))}
                  options={["General", "Technical", "Operational", "Equipment", "Training", "Feedback"]}
                  icon={FaFilter}
                  theme={theme}
                />
                <SelectField
                  label="Urgency Level"
                  value={inquiryForm.urgency}
                  onChange={(val) => setInquiryForm(prev => ({ ...prev, urgency: val }))}
                  options={["Low", "Normal", "High", "Critical"]}
                  icon={FaTrafficLight}
                  theme={theme}
                />
              </div>
              
              <TextareaField
                label="Message"
                value={inquiryForm.message}
                onChange={(val) => setInquiryForm(prev => ({ ...prev, message: val }))}
                placeholder="Describe your inquiry in detail..."
                theme={theme}
              />
              
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <FaSync className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Submit Inquiry
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Recent Activities */}
          <div className={`rounded-2xl border p-6 shadow-lg ${
            theme === 'dark' 
              ? 'bg-gray-800/50 border-gray-700' 
              : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-lg font-semibold flex items-center gap-2 ${
                theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
              }`}>
                <FaHistory className="text-purple-500" />
                Recent Activities
              </h3>
              <button className={`text-sm font-medium ${
                theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'
              }`}>
                View All →
              </button>
            </div>
            <div className="space-y-2">
              {recentActivities.map(activity => (
                <ActivityItem key={activity.id} activity={activity} theme={theme} />
              ))}
            </div>
          </div>

          {/* Incident Distribution */}
          <div className={`rounded-2xl border p-6 shadow-lg ${
            theme === 'dark' 
              ? 'bg-gray-800/50 border-gray-700' 
              : 'bg-white border-gray-200'
          }`}>
            <h3 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${
              theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
            }`}>
              <FaPieChart />
              Incident Distribution
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={70}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: theme === 'dark' ? '#1F2937' : 'white',
                      border: `1px solid ${theme === 'dark' ? '#374151' : '#e5e7eb'}`,
                      borderRadius: '8px',
                      color: theme === 'dark' ? '#F9FAFB' : '#111827'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {pieData.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                  <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {item.name}
                  </span>
                  <span className="ml-auto text-sm font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const EmergencyReportPage = ({ reportForm, setReportForm, sendRequest, loading, theme }) => (
  <div className={`rounded-2xl border p-8 shadow-xl max-w-4xl mx-auto ${
    theme === 'dark' 
      ? 'bg-gray-800/50 border-gray-700' 
      : 'bg-white border-gray-200'
  }`}>
    <div className="mb-8">
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-xl ${
          theme === 'dark' 
            ? 'bg-red-900/20' 
            : 'bg-gradient-to-r from-red-100 to-red-50'
        }`}>
          <FaExclamationTriangle className="text-2xl text-red-600" />
        </div>
        <div>
          <h2 className={`text-3xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            Emergency Report
          </h2>
          <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Immediate incident reporting for emergency response
          </p>
        </div>
      </div>
      <div className={`rounded-xl p-4 border ${
        theme === 'dark'
          ? 'bg-red-900/20 border-red-800 text-red-300'
          : 'bg-red-50 border-red-200 text-red-700'
      }`}>
        <div className="flex items-center gap-2">
          <FaExclamationTriangle />
          <span className="font-semibold">Emergency Alert:</span>
          <span className="ml-2">This report will immediately notify all emergency response teams.</span>
        </div>
      </div>
    </div>

    <form onSubmit={e => {
      e.preventDefault();
      sendRequest("emergency-report", reportForm, () => setReportForm({ 
        reportType: "Fire Outbreak", 
        description: "", 
        location: "", 
        priority: "Medium", 
        casualties: "", 
        severity: "Moderate" 
      }));
    }} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SelectField
          label="Incident Type"
          value={reportForm.reportType}
          onChange={(val) => setReportForm(prev => ({ ...prev, reportType: val }))}
          options={["Fire Outbreak", "Road Accident", "Medical Emergency", "Chemical Spill", "Natural Disaster", "Security Threat"]}
          icon={FaFire}
          theme={theme}
        />
        <SelectField
          label="Priority Level"
          value={reportForm.priority}
          onChange={(val) => setReportForm(prev => ({ ...prev, priority: val }))}
          options={["Low", "Medium", "High", "Critical"]}
          icon={FaTrafficLight}
          theme={theme}
        />
        <SelectField
          label="Severity"
          value={reportForm.severity}
          onChange={(val) => setReportForm(prev => ({ ...prev, severity: val }))}
          options={["Minor", "Moderate", "Severe", "Critical"]}
          icon={FaRadiation}
          theme={theme}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField
          label="Casualties (if known)"
          value={reportForm.casualties}
          onChange={(val) => setReportForm(prev => ({ ...prev, casualties: val }))}
          placeholder="Estimated number"
          icon={FaHeartbeat}
          type="number"
          required={false}
          theme={theme}
        />
        <InputField
          label="Location"
          value={reportForm.location}
          onChange={(val) => setReportForm(prev => ({ ...prev, location: val }))}
          placeholder="Exact location, address or coordinates"
          icon={FaMapMarkerAlt}
          theme={theme}
        />
      </div>

      <TextareaField
        label="Incident Description"
        value={reportForm.description}
        onChange={(val) => setReportForm(prev => ({ ...prev, description: val }))}
        placeholder="Provide detailed description of the incident including time, affected area, and immediate needs..."
        rows={5}
        theme={theme}
      />

      <div className="pt-6 border-t border-gray-700">
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <FaSync className="animate-spin" />
              Alerting Emergency Services...
            </>
          ) : (
            <>
              <FaExclamationTriangle />
              Submit Emergency Report
            </>
          )}
        </button>
        <p className={`text-center text-sm mt-3 ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
        }`}>
          Secure transmission • Encrypted • Immediate dispatch
        </p>
      </div>
    </form>
  </div>
);

const UnitStatusPage = ({ unitForm, setUnitForm, sendRequest, loading, theme }) => (
  <div className={`rounded-2xl border p-8 shadow-xl max-w-4xl mx-auto ${
    theme === 'dark' 
      ? 'bg-gray-800/50 border-gray-700' 
      : 'bg-white border-gray-200'
  }`}>
    <div className="mb-8">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl ${
          theme === 'dark' 
            ? 'bg-green-900/20' 
            : 'bg-gradient-to-r from-green-100 to-green-50'
        }`}>
          <FaAmbulance className="text-2xl text-green-600" />
        </div>
        <div>
          <h2 className={`text-3xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            Unit Status Management
          </h2>
          <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Check or update emergency unit status
          </p>
        </div>
      </div>
    </div>

    <form onSubmit={e => {
      e.preventDefault();
      sendRequest("unit-status", unitForm, () => setUnitForm({ 
        unitName: "", 
        description: "", 
        statusType: "Status Check", 
        unitType: "Ambulance" 
      }));
    }} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <InputField
          label="Unit Name / ID"
          value={unitForm.unitName}
          onChange={(val) => setUnitForm(prev => ({ ...prev, unitName: val }))}
          placeholder="e.g., Fire Engine 12, Ambulance 05"
          icon={FaAmbulance}
          theme={theme}
        />
        <SelectField
          label="Unit Type"
          value={unitForm.unitType}
          onChange={(val) => setUnitForm(prev => ({ ...prev, unitType: val }))}
          options={["Ambulance", "Fire Engine", "Police Car", "Rescue Boat", "Helicopter", "Command Vehicle"]}
          icon={FaCarCrash}
          theme={theme}
        />
        <SelectField
          label="Request Type"
          value={unitForm.statusType}
          onChange={(val) => setUnitForm(prev => ({ ...prev, statusType: val }))}
          options={["Status Check", "Maintenance", "Deployment", "Emergency", "Repair", "Inspection"]}
          icon={FaCog}
          theme={theme}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField
          label="Current Location"
          placeholder="Unit's current location if known"
          icon={FaMapMarkerAlt}
          required={false}
          theme={theme}
        />
        <InputField
          label="Contact Person"
          placeholder="Name of person with unit"
          icon={FaUserShield}
          required={false}
          theme={theme}
        />
      </div>

      <TextareaField
        label="Description / Issue"
        value={unitForm.description}
        onChange={(val) => setUnitForm(prev => ({ ...prev, description: val }))}
        placeholder="Describe the issue or request details including symptoms, location, and immediate needs..."
        rows={5}
        theme={theme}
      />

      <div className="pt-6 border-t border-gray-700">
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <FaSync className="animate-spin" />
              Processing Request...
            </>
          ) : (
            <>
              <FaAmbulance />
              Submit Unit Request
            </>
          )}
        </button>
      </div>
    </form>
  </div>
);

const IncidentLogsPage = ({ logsForm, setLogsForm, sendRequest, loading, theme }) => (
  <div className={`rounded-2xl border p-8 shadow-xl max-w-4xl mx-auto ${
    theme === 'dark' 
      ? 'bg-gray-800/50 border-gray-700' 
      : 'bg-white border-gray-200'
  }`}>
    <div className="mb-8">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl ${
          theme === 'dark' 
            ? 'bg-purple-900/20' 
            : 'bg-gradient-to-r from-purple-100 to-purple-50'
        }`}>
          <FaClipboardList className="text-2xl text-purple-600" />
        </div>
        <div>
          <h2 className={`text-3xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            Incident Logs Request
          </h2>
          <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Access detailed incident reports and logs
          </p>
        </div>
      </div>
    </div>

    <form onSubmit={e => {
      e.preventDefault();
      sendRequest("incident-logs", logsForm, () => setLogsForm({ 
        incidentId: "", 
        details: "", 
        timeframe: "Last 24 hours", 
        reportType: "Summary" 
      }));
    }} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <InputField
          label="Incident ID"
          value={logsForm.incidentId}
          onChange={(val) => setLogsForm(prev => ({ ...prev, incidentId: val }))}
          placeholder="e.g., INC-2024-001"
          icon={FaDatabase}
          required={false}
          theme={theme}
        />
        <SelectField
          label="Timeframe"
          value={logsForm.timeframe}
          onChange={(val) => setLogsForm(prev => ({ ...prev, timeframe: val }))}
          options={["Last 24 hours", "Last 7 days", "Last 30 days", "Last 3 months", "Custom Range"]}
          icon={FaClock}
          theme={theme}
        />
        <SelectField
          label="Report Type"
          value={logsForm.reportType}
          onChange={(val) => setLogsForm(prev => ({ ...prev, reportType: val }))}
          options={["Summary", "Detailed", "Chronological", "Analysis", "All Data"]}
          icon={FaEye}
          theme={theme}
        />
      </div>

      <TextareaField
        label="Request Details"
        value={logsForm.details}
        onChange={(val) => setLogsForm(prev => ({ ...prev, details: val }))}
        placeholder="Specify what information you need from the logs including specific data points, time ranges, or analysis requirements..."
        rows={5}
        theme={theme}
      />

      <div className={`flex items-center justify-between p-4 rounded-xl ${
        theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-50'
      }`}>
        <div className="flex items-center gap-3">
          <FaEye className="text-purple-600" />
          <div>
            <p className={`font-medium ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>
              Access Level Required
            </p>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Your request will be processed within 1-2 business hours
            </p>
          </div>
        </div>
        <button type="button" className={`flex items-center gap-2 font-medium ${
          theme === 'dark' ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-800'
        }`}>
          <FaDownload />
          Download Sample
        </button>
      </div>

      <div className="pt-6 border-t border-gray-700">
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <FaSync className="animate-spin" />
              Processing Log Request...
            </>
          ) : (
            <>
              <FaClipboardList />
              Request Incident Logs
            </>
          )}
        </button>
      </div>
    </form>
  </div>
);

// -----------------
// Mobile Sidebar Component
// -----------------
const MobileSidebar = ({ isOpen, onClose, page, setPage, userName, logout, theme }) => {
  const NavButton = ({ target, icon: Icon, label }) => (
    <button
      onClick={() => {
        setPage(target);
        onClose();
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 w-full ${
        page === target 
          ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg" 
          : theme === 'dark'
          ? "text-gray-300 hover:bg-gray-800 hover:text-white"
          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      <Icon className="text-lg" />
      <span className="font-medium">{label}</span>
      {page === target && (
        <FaArrowRight className="ml-auto" />
      )}
    </button>
  );

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-80 transform transition-transform duration-300 z-50 lg:hidden ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl shadow-lg">
                <FaShieldAlt className="text-2xl text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent dark:from-white dark:to-gray-300">
                  Ops Panel
                </h1>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  v2.1 • Emergency Management
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg ${
                theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
              }`}
            >
              <FaTimes className="text-xl" />
            </button>
          </div>
        </div>

        <div className={`p-6 border-b ${
          theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                <FaUserCircle className="text-xl text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></div>
            </div>
            <div className="flex-1">
              <p className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                {userName}
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                Operations Operator
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          <NavButton target="overview" icon={FaHome} label="Overview" />
          <NavButton target="emergency" icon={FaExclamationTriangle} label="Emergency Report" />
          <NavButton target="unit" icon={FaAmbulance} label="Unit Status" />
          <NavButton target="logs" icon={FaClipboardList} label="Incident Logs" />
        </nav>

        <div className="p-6 border-t border-gray-200 dark:border-gray-800 mt-auto">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3 px-4 rounded-xl transition-all hover:shadow-lg"
          >
            <FaSignOutAlt />
            Logout Session
          </button>
        </div>
      </aside>
    </>
  );
};

// -----------------
// Main Component
// -----------------
const OperationsDashboard = () => {
  const [page, setPage] = useState("overview");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [userName, setUserName] = useState("");
  const [recentActivities, setRecentActivities] = useState([]);
  const [quickStats, setQuickStats] = useState({ 
    emergencies: 12, 
    unitsActive: 8, 
    pending: 5, 
    resolved: 42 
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light'); // 'light' or 'dark'

  const [reportForm, setReportForm] = useState({ 
    reportType: "Fire Outbreak", 
    description: "", 
    location: "", 
    priority: "Medium", 
    casualties: "", 
    severity: "Moderate" 
  });
  
  const [inquiryForm, setInquiryForm] = useState({ 
    title: "", 
    message: "", 
    category: "General", 
    urgency: "Normal" 
  });
  
  const [unitForm, setUnitForm] = useState({ 
    unitName: "", 
    description: "", 
    statusType: "Status Check", 
    unitType: "Ambulance" 
  });
  
  const [logsForm, setLogsForm] = useState({ 
    incidentId: "", 
    details: "", 
    timeframe: "Last 24 hours", 
    reportType: "Summary" 
  });

  const API = "http://localhost:5000/api";

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const role = localStorage.getItem("userRole");
    if (!token || role !== "user") window.location.href = "/login";

    const email = localStorage.getItem("userEmail") || "operator@example.com";
    setUserName(email.split("@")[0].replace(/^./, s => s.toUpperCase()));

    // Load saved theme preference
    const savedTheme = localStorage.getItem('dashboard-theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }

    setRecentActivities([
      { id: 1, type: "emergency", title: "Fire reported downtown", location: "Main Street", time: "10:30 AM", status: "active" },
      { id: 2, type: "unit", title: "Ambulance dispatched", location: "Highway 5", time: "09:45 AM", status: "completed" },
      { id: 3, type: "inquiry", title: "Equipment maintenance request", location: "Station 3", time: "Yesterday", status: "pending" },
      { id: 4, type: "emergency", title: "Road accident clearance", location: "I-95 North", time: "08:15 AM", status: "completed" },
    ]);

    const interval = setInterval(() => {
      setQuickStats(prev => ({ 
        ...prev, 
        emergencies: prev.emergencies + Math.floor(Math.random() * 2), 
        resolved: prev.resolved + Math.floor(Math.random() * 3) 
      }));
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('dashboard-theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const sendRequest = async (endpoint, payload, resetCallback, successMessage = "Submitted successfully!") => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await axios.post(`${API}/${endpoint}`, payload, {
        headers: { 
          Authorization: localStorage.getItem("authToken"), 
          "Content-Type": "application/json" 
        },
      });
      
      setMessage({ 
        type: "success", 
        text: successMessage, 
        details: res.data?.message || "Your request has been received and is being processed." 
      });

      const newActivity = {
        id: Date.now(),
        type: endpoint.includes("emergency") ? "emergency" : endpoint.includes("unit") ? "unit" : "inquiry",
        title: `${endpoint.replace("-", " ")} submitted`,
        location: payload.location || "N/A",
        time: "Just now",
        status: "active",
      };
      
      setRecentActivities(prev => [newActivity, ...prev.slice(0, 4)]);
      setQuickStats(prev => ({ 
        ...prev, 
        emergencies: endpoint === "emergency-report" ? prev.emergencies + 1 : prev.emergencies, 
        pending: prev.pending + 1 
      }));

      resetCallback();
      setTimeout(() => setMessage(null), 5000);
    } catch (err) {
      setMessage({ 
        type: "error", 
        text: "Submission failed", 
        details: err.response?.data?.error || "Please check your connection and try again." 
      });
    }
    setLoading(false);
  };

  const NavButton = ({ target, icon: Icon, label }) => (
    <button
      onClick={() => setPage(target)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
        page === target 
          ? theme === 'dark'
            ? "bg-gradient-to-r from-blue-900/30 to-blue-800/20 border border-blue-800 text-blue-400 shadow-lg"
            : "bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 text-blue-600 shadow-sm" 
          : theme === 'dark'
          ? "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
          : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
      }`}
    >
      <Icon className={`text-lg ${page === target ? 'text-blue-500' : 'text-gray-400'}`} />
      <span className="font-medium">{label}</span>
      {page === target && (
        <FaChevronRight className="ml-auto text-blue-500" />
      )}
    </button>
  );

  return (
    <ThemeContext.Provider value={theme}>
      <div className={`min-h-screen flex transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100' 
          : 'bg-gradient-to-br from-gray-50 via-white to-blue-50 text-gray-900'
      }`}>
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-30 p-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
        >
          <FaBars className="text-xl" />
        </button>

        {/* Mobile Sidebar */}
        <MobileSidebar 
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          page={page}
          setPage={setPage}
          userName={userName}
          logout={logout}
          theme={theme}
        />

        {/* Fixed Desktop Sidebar */}
        <aside className={`hidden lg:flex w-80 flex-col min-h-screen fixed left-0 top-0 bottom-0 z-30 shadow-xl transition-colors duration-300 ${
          theme === 'dark' 
            ? 'bg-gray-900 border-r border-gray-800' 
            : 'bg-white border-r border-gray-200'
        }`}>
          <div className={`p-6 border-b ${
            theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
          }`}>
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl shadow-lg">
                <FaShieldAlt className="text-2xl text-white" />
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent' 
                    : 'bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent'
                }`}>
                  Ops Panel
                </h1>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  v2.1 • Emergency Management
                </p>
              </div>
            </div>
          </div>

          <div className={`p-6 border-b ${
            theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
          }`}>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                  <FaUserCircle className="text-xl text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></div>
              </div>
              <div className="flex-1">
                <p className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                  {userName}
                </p>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  Operations Operator
                </p>
              </div>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                <FaCog className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
              </button>
            </div>
          </div>

          <nav className="flex-1 p-6 space-y-2">
            <NavButton target="overview" icon={FaHome} label="Overview" />
            <NavButton target="emergency" icon={FaExclamationTriangle} label="Emergency Report" />
            <NavButton target="unit" icon={FaAmbulance} label="Unit Status" />
            <NavButton target="logs" icon={FaClipboardList} label="Incident Logs" />
          </nav>

          <div className={`p-6 border-t ${
            theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
          } mt-auto`}>
            <button
              onClick={logout}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3 px-4 rounded-xl transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              <FaSignOutAlt />
              Logout Session
            </button>
          </div>
        </aside>

        {/* Main Content with margin for fixed sidebar */}
        <main className="flex-1 lg:ml-80 p-4 lg:p-6 xl:p-8 overflow-auto">
          {/* Top Header */}
          <div className="mb-6 lg:mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <h1 className={`text-2xl lg:text-4xl font-bold ${
                    theme === 'dark' 
                      ? 'bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent' 
                      : 'bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent'
                  }`}>
                    {page === "overview" && "Operations Overview"}
                    {page === "emergency" && "Emergency Reporting"}
                    {page === "unit" && "Unit Status Management"}
                    {page === "logs" && "Incident Logs Request"}
                  </h1>
                  {/* Theme Toggle Button */}
                  <button
                    onClick={toggleTheme}
                    className={`p-2 rounded-xl transition-all ${
                      theme === 'dark'
                        ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {theme === 'dark' ? <FaSun className="text-lg" /> : <FaMoon className="text-lg" />}
                  </button>
                </div>
                <p className={`flex items-center gap-2 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <FaClock className="text-gray-400" />
                  Last updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg relative">
                  <FaBell className={`text-xl ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    3
                  </span>
                </button>
                <div className="hidden md:flex items-center rounded-full px-4 py-2 border ${
                  theme === 'dark'
                    ? 'bg-gray-800 border-gray-700'
                    : 'bg-gray-100 border-gray-200'
                }">
                  <FaSearch className={`mr-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
                  <input
                    type="text"
                    placeholder="Search operations..."
                    className={`bg-transparent border-none outline-none w-32 lg:w-48 ${
                      theme === 'dark'
                        ? 'text-white placeholder-gray-500'
                        : 'text-gray-900 placeholder-gray-500'
                    }`}
                  />
                </div>
              </div>
            </div>
            
            {message && <StatusMessage message={message} theme={theme} />}
          </div>

          {/* Page Content */}
          <div className="flex justify-center w-full">
            {page === "overview" && (
              <OverviewPage 
                inquiryForm={inquiryForm} 
                setInquiryForm={setInquiryForm} 
                sendRequest={sendRequest} 
                loading={loading} 
                quickStats={quickStats} 
                recentActivities={recentActivities} 
                theme={theme}
              />
            )}
            {page === "emergency" && (
              <EmergencyReportPage 
                reportForm={reportForm} 
                setReportForm={setReportForm} 
                sendRequest={sendRequest} 
                loading={loading} 
                theme={theme}
              />
            )}
            {page === "unit" && (
              <UnitStatusPage 
                unitForm={unitForm} 
                setUnitForm={setUnitForm} 
                sendRequest={sendRequest} 
                loading={loading} 
                theme={theme}
              />
            )}
            {page === "logs" && (
              <IncidentLogsPage 
                logsForm={logsForm} 
                setLogsForm={setLogsForm} 
                sendRequest={sendRequest} 
                loading={loading} 
                theme={theme}
              />
            )}
          </div>

          {/* Emergency Hotline Footer */}
          <footer className="mt-8 lg:mt-12 pt-6 lg:pt-8 border-t border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              <div className={`flex items-center gap-4 p-4 rounded-2xl border ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-blue-900/20 to-blue-800/10 border-blue-800'
                  : 'bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200'
              }`}>
                <div className="p-3 bg-blue-600 rounded-xl">
                  <FaPhoneAlt className="text-2xl text-white" />
                </div>
                <div>
                  <p className={`font-semibold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>
                    Emergency Hotline
                  </p>
                  <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">911 / 112</p>
                </div>
              </div>
              
              <div className={`flex items-center gap-4 p-4 rounded-2xl border ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-green-900/20 to-green-800/10 border-green-800'
                  : 'bg-gradient-to-r from-green-50 to-green-100 border border-green-200'
              }`}>
                <div className="p-3 bg-green-600 rounded-xl">
                  <FaFirstAid className="text-2xl text-white" />
                </div>
                <div>
                  <p className={`font-semibold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>
                    Medical Emergency
                  </p>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-400">107</p>
                </div>
              </div>
              
              <div className={`flex items-center gap-4 p-4 rounded-2xl border ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-red-900/20 to-red-800/10 border-red-800'
                  : 'bg-gradient-to-r from-red-50 to-red-100 border border-red-200'
              }`}>
                <div className="p-3 bg-red-600 rounded-xl">
                  <FaFire className="text-2xl text-white" />
                </div>
                <div>
                  <p className={`font-semibold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>
                    Fire Department
                  </p>
                  <p className="text-2xl font-bold text-red-700 dark:text-red-400">101</p>
                </div>
              </div>
            </div>
            
            <div className={`mt-6 text-center text-sm ${
              theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
            }`}>
              <p>© {new Date().getFullYear()} Emergency Operations System • 24/7 Monitoring Active</p>
              <p className="mt-1">All communications are encrypted and secured</p>
            </div>
          </footer>
        </main>
      </div>
    </ThemeContext.Provider>
  );
};

export default OperationsDashboard;