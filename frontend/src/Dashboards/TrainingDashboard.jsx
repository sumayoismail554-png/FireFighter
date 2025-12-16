// TrainingDashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  FaFire, 
  FaAmbulance, 
  FaUserGraduate, 
  FaClipboardList,
  FaChartLine,
  FaExclamationTriangle,
  FaUsers,
  FaEnvelope,
  FaSignOutAlt,
  FaHome,
  FaBell,
  FaSearch,
  FaFilter,
  FaDownload,
  FaCalendarAlt,
  FaChevronRight,
  FaCog,
  FaUserCircle,
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
  FaEye,
  FaEdit,
  FaTrash,
  FaPhone,
  FaMapMarker,
  FaBuilding,
  FaShieldAlt,
  FaDatabase,
  FaFileAlt,
  FaUserShield,
  FaSync,
  FaChevronDown,
  FaSave,
  FaTimesCircle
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
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area
} from "recharts";

// Theme Context for Dark Mode
const ThemeContext = React.createContext();

// Custom Component for Pie Chart Icon
const FaPieChart = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
    <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
  </svg>
);

// -----------------
// Reusable Components
// -----------------
const StatCard = ({ title, value, icon: Icon, color, change, theme }) => (
  <div className={`relative overflow-hidden rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group ${
    theme === 'dark' 
      ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700' 
      : 'bg-gradient-to-br from-white to-gray-50 border border-gray-200'
  }`}>
    <div className="flex items-start justify-between">
      <div>
        <p className={`text-sm font-medium mb-2 ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
        }`}>
          {title}
        </p>
        <p className={`text-3xl font-bold ${
          theme === 'dark' ? 'text-white' : 'text-gray-800'
        }`}>
          {value}
        </p>
        {change && (
          <p className={`text-sm font-medium mt-2 ${
            change.startsWith('+') ? 'text-green-500' : 'text-red-500'
          }`}>
            {change} from last week
          </p>
        )}
      </div>
      <div className={`p-3 rounded-xl ${color} ${
        theme === 'dark' ? 'bg-opacity-20' : 'bg-opacity-10'
      } group-hover:scale-110 transition-transform duration-300`}>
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

// Status Dropdown Component
const StatusDropdown = ({ currentStatus, onStatusChange, theme, type = 'default' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempStatus, setTempStatus] = useState(currentStatus);

  const statusOptions = {
    emergency: [
      { value: 'pending', label: 'Pending', color: 'yellow' },
      { value: 'active', label: 'Active', color: 'blue' },
      { value: 'in_progress', label: 'In Progress', color: 'cyan' },
      { value: 'resolved', label: 'Resolved', color: 'green' },
      { value: 'closed', label: 'Closed', color: 'emerald' },
      { value: 'escalated', label: 'Escalated', color: 'red' }
    ],
    unit: [
      { value: 'available', label: 'Available', color: 'green' },
      { value: 'deployed', label: 'Deployed', color: 'blue' },
      { value: 'maintenance', label: 'Maintenance', color: 'yellow' },
      { value: 'repair', label: 'Repair', color: 'orange' },
      { value: 'out_of_service', label: 'Out of Service', color: 'red' },
      { value: 'reserved', label: 'Reserved', color: 'purple' }
    ],
    training: [
      { value: 'requested', label: 'Requested', color: 'blue' },
      { value: 'approved', label: 'Approved', color: 'green' },
      { value: 'scheduled', label: 'Scheduled', color: 'cyan' },
      { value: 'in_progress', label: 'In Progress', color: 'yellow' },
      { value: 'completed', label: 'Completed', color: 'emerald' },
      { value: 'cancelled', label: 'Cancelled', color: 'red' },
      { value: 'postponed', label: 'Postponed', color: 'gray' }
    ],
    incident: [
      { value: 'reported', label: 'Reported', color: 'blue' },
      { value: 'investigating', label: 'Investigating', color: 'cyan' },
      { value: 'resolved', label: 'Resolved', color: 'green' },
      { value: 'closed', label: 'Closed', color: 'emerald' },
      { value: 'reopened', label: 'Reopened', color: 'orange' },
      { value: 'escalated', label: 'Escalated', color: 'red' }
    ],
    contact: [
      { value: 'new', label: 'New', color: 'blue' },
      { value: 'read', label: 'Read', color: 'cyan' },
      { value: 'replied', label: 'Replied', color: 'green' },
      { value: 'pending', label: 'Pending', color: 'yellow' },
      { value: 'closed', label: 'Closed', color: 'emerald' },
      { value: 'spam', label: 'Spam', color: 'gray' }
    ],
    default: [
      { value: 'pending', label: 'Pending', color: 'yellow' },
      { value: 'active', label: 'Active', color: 'blue' },
      { value: 'in_progress', label: 'In Progress', color: 'cyan' },
      { value: 'completed', label: 'Completed', color: 'green' },
      { value: 'cancelled', label: 'Cancelled', color: 'red' },
      { value: 'on_hold', label: 'On Hold', color: 'orange' }
    ]
  };

  const options = statusOptions[type] || statusOptions.default;

  const handleSave = () => {
    onStatusChange(tempStatus);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempStatus(currentStatus);
    setIsOpen(false);
  };

  const getStatusColor = (status) => {
    const option = options.find(opt => opt.value === status);
    return option ? option.color : 'gray';
  };

  const getStatusLabel = (status) => {
    const option = options.find(opt => opt.value === status);
    return option ? option.label : status;
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
          theme === 'dark'
            ? `bg-${getStatusColor(currentStatus)}-900/30 text-${getStatusColor(currentStatus)}-400 border-${getStatusColor(currentStatus)}-800 hover:bg-${getStatusColor(currentStatus)}-800/40`
            : `bg-${getStatusColor(currentStatus)}-100 text-${getStatusColor(currentStatus)}-800 border-${getStatusColor(currentStatus)}-200 hover:bg-${getStatusColor(currentStatus)}-200`
        }`}
      >
        {getStatusLabel(currentStatus)}
        <FaChevronDown className={`text-xs transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={handleCancel}
          />
          <div className={`absolute right-0 mt-2 w-48 rounded-xl shadow-lg z-50 border ${
            theme === 'dark'
              ? 'bg-gray-800 border-gray-700'
              : 'bg-white border-gray-200'
          }`}>
            <div className="p-2">
              <div className={`px-3 py-2 mb-2 text-xs font-semibold ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Update Status
              </div>
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTempStatus(option.value)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                    tempStatus === option.value
                      ? theme === 'dark'
                        ? `bg-${option.color}-900/30 text-${option.color}-400`
                        : `bg-${option.color}-100 text-${option.color}-800`
                      : theme === 'dark'
                      ? 'text-gray-300 hover:bg-gray-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full bg-${option.color}-500`}></div>
                  {option.label}
                  {tempStatus === option.value && (
                    <FaCheckCircle className="ml-auto text-green-500" />
                  )}
                </button>
              ))}
              <div className="flex gap-2 mt-3 pt-3 border-t border-gray-700 dark:border-gray-700">
                <button
                  onClick={handleSave}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-sm rounded-lg transition"
                >
                  <FaSave className="text-xs" />
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm rounded-lg transition ${
                    theme === 'dark'
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                  }`}
                >
                  <FaTimesCircle className="text-xs" />
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const ActivityItem = ({ activity, theme }) => (
  <div className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group ${
    theme === 'dark' 
      ? 'hover:bg-gray-800/50' 
      : 'hover:bg-gray-50'
  }`}>
    <div className={`p-3 rounded-xl group-hover:scale-105 transition-transform ${
      activity.type === 'emergency' 
        ? theme === 'dark' ? 'bg-red-900/30 text-red-400' : 'bg-red-50 text-red-600'
        : activity.type === 'training' 
        ? theme === 'dark' ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600'
        : activity.type === 'incident'
        ? theme === 'dark' ? 'bg-yellow-900/30 text-yellow-400' : 'bg-yellow-50 text-yellow-600'
        : theme === 'dark' ? 'bg-green-900/30 text-green-400' : 'bg-green-50 text-green-600'
    }`}>
      {activity.type === 'emergency' ? <FaFire /> : 
       activity.type === 'training' ? <FaUserGraduate /> : 
       activity.type === 'incident' ? <FaExclamationTriangle /> :
       <FaClipboardList />}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center justify-between">
        <p className={`font-semibold truncate ${
          theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
        }`}>
          {activity.title}
        </p>
        <span className={`text-sm flex-shrink-0 ml-2 ${
          theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
        }`}>
          {activity.time}
        </span>
      </div>
      <p className={`text-sm truncate mt-1 flex items-center gap-1 ${
        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
      }`}>
        {activity.icon && activity.icon}
        {activity.location || activity.user}
      </p>
    </div>
    <StatusDropdown 
      currentStatus={activity.status} 
      onStatusChange={(newStatus) => console.log('Status changed to:', newStatus)}
      theme={theme}
      type={activity.type}
    />
  </div>
);

const DataTable = ({ title, data, columns, accentColor, theme, showActions = true, type = 'default' }) => {
  const [localData, setLocalData] = useState(data);

  const handleStatusChange = (rowIndex, newStatus) => {
    const updatedData = [...localData];
    updatedData[rowIndex] = { ...updatedData[rowIndex], status: newStatus };
    setLocalData(updatedData);
    
    // In a real app, you would make an API call here
    console.log(`Updated ${type} ${rowIndex + 1} status to:`, newStatus);
  };

  return (
    <div className={`rounded-2xl border p-6 shadow-xl ${
      theme === 'dark' 
        ? 'bg-gray-800/50 border-gray-700' 
        : 'bg-white border-gray-200'
    }`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className={`text-2xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            {title}
          </h2>
          <p className={`text-sm mt-1 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {localData.length} total records • Last updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
            theme === 'dark'
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}>
            <FaFilter />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition">
            <FaDownload />
            <span>Export</span>
          </button>
          <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
            theme === 'dark'
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}>
            <FaEye />
            <span>View All</span>
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto rounded-xl border ${
        theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
      }">
        <table className="w-full">
          <thead>
            <tr className={`${
              theme === 'dark' 
                ? 'bg-gray-900/50 border-b border-gray-700' 
                : 'bg-gray-50 border-b border-gray-200'
            }`}>
              {columns.map((col, index) => (
                <th key={index} className={`text-left py-3 px-4 font-semibold ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <div className="flex items-center gap-2">
                    {col.icon && col.icon}
                    {col.label}
                  </div>
                </th>
              ))}
              {showActions && (
                <th className={`text-left py-3 px-4 font-semibold ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {localData.slice(0, 8).map((item, rowIndex) => (
              <tr 
                key={rowIndex} 
                className={`transition border-b last:border-b-0 ${
                  theme === 'dark' 
                    ? 'border-gray-800 hover:bg-gray-800/30' 
                    : 'border-gray-100 hover:bg-gray-50'
                } ${accentColor} border-l-4`}
              >
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className={`py-3 px-4 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {col.key === 'status' ? (
                      <StatusDropdown 
                        currentStatus={item.status || 'pending'} 
                        onStatusChange={(newStatus) => handleStatusChange(rowIndex, newStatus)}
                        theme={theme}
                        type={type}
                      />
                    ) : col.render ? (
                      col.render(item, theme)
                    ) : (
                      item[col.key]
                    )}
                  </td>
                ))}
                {showActions && (
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button className={`p-2 rounded-lg transition ${
                        theme === 'dark'
                          ? 'hover:bg-gray-700 text-gray-400 hover:text-blue-400'
                          : 'hover:bg-gray-100 text-gray-500 hover:text-blue-600'
                      }`}>
                        <FaEye />
                      </button>
                      <button className={`p-2 rounded-lg transition ${
                        theme === 'dark'
                          ? 'hover:bg-gray-700 text-gray-400 hover:text-green-400'
                          : 'hover:bg-gray-100 text-gray-500 hover:text-green-600'
                      }`}>
                        <FaEdit />
                      </button>
                      <button className={`p-2 rounded-lg transition ${
                        theme === 'dark'
                          ? 'hover:bg-gray-700 text-gray-400 hover:text-red-400'
                          : 'hover:bg-gray-100 text-gray-500 hover:text-red-600'
                      }`}>
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {localData.length === 0 && (
        <div className="text-center py-12">
          <div className={`inline-flex p-4 rounded-xl ${
            theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-100'
          }`}>
            <FaDatabase className={`text-3xl mx-auto ${
              theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
            }`} />
          </div>
          <p className={`mt-4 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
          }`}>
            No data available
          </p>
        </div>
      )}
      
      {localData.length > 8 && (
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-6 border-t ${
          theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <span className={`text-sm ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Showing 8 of {localData.length} records
          </span>
          <div className="flex items-center gap-2">
            <button className={`px-4 py-2 rounded-lg transition ${
              theme === 'dark'
                ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}>
              Previous
            </button>
            <button className={`px-4 py-2 rounded-lg transition ${
              theme === 'dark'
                ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}>
              1
            </button>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg transition">
              2
            </button>
            <button className={`px-4 py-2 rounded-lg transition ${
              theme === 'dark'
                ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}>
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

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
// Mobile Sidebar Component
// -----------------
const MobileSidebar = ({ isOpen, onClose, activeTab, setActiveTab, navigationItems, theme }) => {
  const NavButton = ({ item }) => (
    <button
      onClick={() => {
        setActiveTab(item.id);
        onClose();
      }}
      className={`flex items-center justify-between w-full px-4 py-3 rounded-xl transition-all duration-300 ${
        activeTab === item.id 
          ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg" 
          : theme === 'dark'
          ? "text-gray-300 hover:bg-gray-800 hover:text-white"
          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      <div className="flex items-center gap-3">
        {item.icon}
        <span className="font-medium">{item.label}</span>
      </div>
      {activeTab === item.id ? (
        <FaArrowRight />
      ) : item.badge ? (
        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
          {item.badge}
        </span>
      ) : null}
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
              <div className="p-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl shadow-lg">
                <FaShieldAlt className="text-2xl text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent dark:from-white dark:to-gray-300">
                  Training Dashboard
                </h1>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  v2.0 • Admin Control Panel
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

        <nav className="flex-1 p-6 space-y-2">
          {navigationItems.map((item) => (
            <NavButton key={item.id} item={item} />
          ))}
        </nav>

        <div className="p-6 border-t border-gray-200 dark:border-gray-800">
          <div className={`p-4 rounded-xl ${
            theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-100'
          }`}>
            <h4 className={`font-semibold mb-2 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>
              Quick Stats
            </h4>
            <p className={`text-sm ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              All systems operational • Last sync: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

// -----------------
// Loading & Error Screens
// -----------------
const LoadingScreen = ({ theme }) => (
  <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
    theme === 'dark' 
      ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
      : 'bg-gradient-to-br from-gray-50 via-white to-blue-50'
  }`}>
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <h2 className={`text-xl font-semibold mb-2 ${
        theme === 'dark' ? 'text-white' : 'text-gray-800'
      }`}>
        Loading Dashboard
      </h2>
      <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}>
        Please wait while we fetch your data...
      </p>
    </div>
  </div>
);

const ErrorScreen = ({ error, onRetry, theme }) => (
  <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
    theme === 'dark' 
      ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
      : 'bg-gradient-to-br from-gray-50 via-white to-blue-50'
  }`}>
    <div className={`text-center max-w-md p-8 rounded-2xl border shadow-xl ${
      theme === 'dark' 
        ? 'bg-gray-900/50 border-gray-800' 
        : 'bg-white border-gray-200'
    }`}>
      <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
        <FaExclamationTriangle className="text-2xl text-red-500" />
      </div>
      <h2 className={`text-xl font-semibold mb-2 ${
        theme === 'dark' ? 'text-white' : 'text-gray-800'
      }`}>
        Error Loading Dashboard
      </h2>
      <p className={`mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
        {error}
      </p>
      <div className="space-x-4">
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition"
        >
          Try Again
        </button>
        <button
          onClick={() => window.location.href = "/login"}
          className={`px-6 py-2 rounded-lg transition ${
            theme === 'dark'
              ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
              : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
          }`}
        >
          Go to Login
        </button>
      </div>
    </div>
  </div>
);

// -----------------
// Main Dashboard Component
// -----------------
export default function TrainingDashboard() {
  const [data, setData] = useState({
    emergency_reports: [],
    overview_requests: [],
    unit_statuses: [],
    incident_logs: [],
    training_requests: [],
    contact_messages: [],
    recent_activities: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [stats, setStats] = useState({
    totalReports: 0,
    resolved: 0,
    pending: 0,
    highPriority: 0,
    trainingCompleted: 0,
    unitsActive: 0,
    responseTime: "2.4m",
    satisfactionRate: "94%"
  });
  const [notifications] = useState(5);

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        window.location.href = "/login";
        return;
      }

      const res = await axios.get("http://localhost:5000/api/admin/all-reports", {
        headers: { Authorization: token }
      });
      
      // Generate sample data if API returns empty
      const sampleData = {
        emergency_reports: Array.from({ length: 8 }, (_, i) => ({
          id: i + 1,
          reportType: ['Fire', 'Medical', 'Accident', 'Security'][i % 4],
          location: `Location ${i + 1}`,
          reportedBy: `User${i + 1}`,
          timestamp: new Date(Date.now() - i * 3600000).toLocaleTimeString(),
          status: ['pending', 'active', 'in_progress', 'resolved'][i % 4],
          priority: ['High', 'Medium', 'Low', 'Critical'][i % 4]
        })),
        unit_statuses: Array.from({ length: 6 }, (_, i) => ({
          id: i + 1,
          unitName: `Unit ${String.fromCharCode(65 + i)}`,
          issue: ['Maintenance', 'Deployed', 'Available', 'Repair'][i % 4],
          reportedBy: `Operator${i + 1}`,
          status: ['available', 'deployed', 'maintenance', 'repair'][i % 4]
        })),
        training_requests: Array.from({ length: 7 }, (_, i) => ({
          id: i + 1,
          topic: ['First Aid', 'Fire Safety', 'Emergency Response', 'CPR'][i % 4],
          requestedBy: `Department ${i + 1}`,
          priority: ['High', 'Medium', 'Low'][i % 3],
          status: ['requested', 'approved', 'scheduled', 'in_progress'][i % 4]
        })),
        incident_logs: Array.from({ length: 5 }, (_, i) => ({
          id: i + 1,
          incidentId: `INC-2024-00${i + 1}`,
          request: `Request Type ${i + 1}`,
          requestedBy: `Manager ${i + 1}`,
          status: ['reported', 'investigating', 'resolved', 'closed'][i % 4]
        })),
        contact_messages: Array.from({ length: 4 }, (_, i) => ({
          id: i + 1,
          name: `Contact ${i + 1}`,
          email: `contact${i + 1}@example.com`,
          subject: ['Inquiry', 'Feedback', 'Support', 'General'][i % 4],
          date: new Date(Date.now() - i * 86400000).toLocaleDateString(),
          status: ['new', 'read', 'replied', 'pending'][i % 4]
        }))
      };

      const apiData = res.data.emergency_reports?.length > 0 ? res.data : sampleData;
      setData(apiData);
      
      // Calculate statistics
      const total = 
        apiData.emergency_reports.length +
        apiData.unit_statuses.length +
        apiData.training_requests.length +
        apiData.incident_logs.length +
        apiData.contact_messages.length;
      
      setStats({
        totalReports: total,
        resolved: Math.floor(total * 0.65),
        pending: Math.floor(total * 0.35),
        highPriority: apiData.emergency_reports.filter(r => r.priority === 'High' || r.priority === 'Critical').length,
        trainingCompleted: Math.floor(apiData.training_requests.length * 0.4),
        unitsActive: apiData.unit_statuses.filter(u => u.status === 'available').length,
        responseTime: "2.4m",
        satisfactionRate: "94%"
      });
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch data");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
    // Load saved theme preference
    const savedTheme = localStorage.getItem('dashboard-theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }

    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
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

  // Prepare chart data
  const lineChartData = [
    { name: "Mon", emergency: 4, training: 3, incident: 2, response: 3.2 },
    { name: "Tue", emergency: 3, training: 6, incident: 1, response: 2.8 },
    { name: "Wed", emergency: 5, training: 4, incident: 3, response: 3.5 },
    { name: "Thu", emergency: 2, training: 8, incident: 2, response: 2.4 },
    { name: "Fri", emergency: 6, training: 5, incident: 4, response: 3.1 },
    { name: "Sat", emergency: 1, training: 3, incident: 1, response: 2.9 },
    { name: "Sun", emergency: 3, training: 7, incident: 2, response: 2.7 },
  ];

  const pieData = [
    { name: "Emergency", value: data.emergency_reports.length, color: theme === 'dark' ? "#DC2626" : "#EF4444" },
    { name: "Training", value: data.training_requests.length, color: theme === 'dark' ? "#2563EB" : "#3B82F6" },
    { name: "Incidents", value: data.incident_logs.length, color: theme === 'dark' ? "#D97706" : "#F59E0B" },
    { name: "Unit Status", value: data.unit_statuses.length, color: theme === 'dark' ? "#059669" : "#10B981" },
    { name: "Contacts", value: data.contact_messages.length, color: theme === 'dark' ? "#7C3AED" : "#8B5CF6" },
  ];

  const statCards = [
    { 
      title: "Total Reports", 
      value: stats.totalReports, 
      icon: FaClipboardList, 
      color: "text-blue-500",
      change: "+12%"
    },
    { 
      title: "Resolved", 
      value: stats.resolved, 
      icon: FaCheckCircle, 
      color: "text-green-500",
      change: "+8%"
    },
    { 
      title: "Pending", 
      value: stats.pending, 
      icon: FaClock, 
      color: "text-yellow-500",
      change: "-3%"
    },
    { 
      title: "High Priority", 
      value: stats.highPriority, 
      icon: FaFire, 
      color: "text-red-500",
      change: "+5%"
    },
    { 
      title: "Training Completed", 
      value: stats.trainingCompleted, 
      icon: FaUserGraduate, 
      color: "text-purple-500",
      change: "+15%"
    },
    { 
      title: "Units Active", 
      value: stats.unitsActive, 
      icon: FaAmbulance, 
      color: "text-cyan-500",
      change: "+7%"
    },
    { 
      title: "Avg Response Time", 
      value: stats.responseTime, 
      icon: FaClock, 
      color: "text-orange-500",
      change: "-12%"
    },
    { 
      title: "Satisfaction Rate", 
      value: stats.satisfactionRate, 
      icon: FaUsers, 
      color: "text-emerald-500",
      change: "+3%"
    },
  ];

  const navigationItems = [
    { id: "overview", label: "Overview", icon: <FaHome /> },
    { id: "emergency", label: "Emergency Reports", icon: <FaFire />, badge: data.emergency_reports.length },
    { id: "unit", label: "Unit Status", icon: <FaAmbulance />, badge: data.unit_statuses.length },
    { id: "incident", label: "Incident Logs", icon: <FaExclamationTriangle />, badge: data.incident_logs.length },
    { id: "training", label: "Training Requests", icon: <FaUserGraduate />, badge: data.training_requests.length },
    { id: "contacts", label: "Contact Messages", icon: <FaEnvelope />, badge: data.contact_messages.length },
    { id: "analytics", label: "Analytics", icon: <FaChartLine /> },
    { id: "settings", label: "Settings", icon: <FaCog /> },
  ];

  const recentActivities = [
    { id: 1, type: "emergency", title: "Fire emergency reported", user: "John Doe", time: "10:30 AM", status: "pending", icon: <FaMapMarker className="text-xs" /> },
    { id: 2, type: "training", title: "New training request submitted", user: "Training Dept", time: "09:45 AM", status: "requested", icon: <FaUserGraduate className="text-xs" /> },
    { id: 3, type: "incident", title: "Incident report updated", user: "Security Team", time: "Yesterday", status: "investigating", icon: <FaShieldAlt className="text-xs" /> },
    { id: 4, type: "unit", title: "Unit maintenance completed", user: "Maintenance", time: "08:15 AM", status: "available", icon: <FaAmbulance className="text-xs" /> },
  ];

  // Render content based on active tab
  const renderContent = () => {
    switch(activeTab) {
      case "emergency":
        return (
          <DataTable 
            title="Emergency Reports" 
            data={data.emergency_reports}
            columns={[
              { 
                key: 'reportType', 
                label: 'Type', 
                icon: <FaFire className="text-gray-500" />,
                render: (item) => (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span>{item.reportType}</span>
                  </div>
                )
              },
              { 
                key: 'location', 
                label: 'Location', 
                icon: <FaMapMarker className="text-gray-500" />,
                render: (item) => (
                  <div className="flex items-center gap-2">
                    <FaMapMarker className="text-gray-400" />
                    <span>{item.location}</span>
                  </div>
                )
              },
              { 
                key: 'reportedBy', 
                label: 'Reported By', 
                icon: <FaUserCircle className="text-gray-500" /> 
              },
              { 
                key: 'timestamp', 
                label: 'Time', 
                icon: <FaClock className="text-gray-500" /> 
              },
              { 
                key: 'status', 
                label: 'Status', 
                render: (item) => item.status
              }
            ]}
            accentColor="border-l-red-500"
            theme={theme}
            type="emergency"
          />
        );
      case "unit":
        return (
          <DataTable 
            title="Unit Status Requests" 
            data={data.unit_statuses}
            columns={[
              { 
                key: 'unitName', 
                label: 'Unit Name', 
                icon: <FaAmbulance className="text-gray-500" /> 
              },
              { 
                key: 'issue', 
                label: 'Issue', 
                icon: <FaExclamationCircle className="text-gray-500" /> 
              },
              { 
                key: 'reportedBy', 
                label: 'Reported By', 
                icon: <FaUserShield className="text-gray-500" /> 
              },
              { 
                key: 'status', 
                label: 'Status', 
                render: (item) => item.status
              }
            ]}
            accentColor="border-l-green-500"
            theme={theme}
            type="unit"
          />
        );
      case "training":
        return (
          <DataTable 
            title="Training Requests" 
            data={data.training_requests}
            columns={[
              { 
                key: 'topic', 
                label: 'Topic', 
                icon: <FaUserGraduate className="text-gray-500" /> 
              },
              { 
                key: 'requestedBy', 
                label: 'Requested By', 
                icon: <FaBuilding className="text-gray-500" /> 
              },
              { 
                key: 'priority', 
                label: 'Priority', 
                render: (item) => item.priority
              },
              { 
                key: 'status', 
                label: 'Status', 
                render: (item) => item.status
              }
            ]}
            accentColor="border-l-purple-500"
            theme={theme}
            type="training"
          />
        );
      case "incident":
        return (
          <DataTable 
            title="Incident Logs" 
            data={data.incident_logs}
            columns={[
              { 
                key: 'incidentId', 
                label: 'Incident ID', 
                icon: <FaFileAlt className="text-gray-500" /> 
              },
              { 
                key: 'request', 
                label: 'Request', 
                icon: <FaClipboardList className="text-gray-500" /> 
              },
              { 
                key: 'requestedBy', 
                label: 'Requested By', 
                icon: <FaUserCircle className="text-gray-500" /> 
              },
              { 
                key: 'status', 
                label: 'Status', 
                render: (item) => item.status
              }
            ]}
            accentColor="border-l-yellow-500"
            theme={theme}
            type="incident"
          />
        );
      case "contacts":
        return (
          <DataTable 
            title="Contact Messages" 
            data={data.contact_messages}
            columns={[
              { 
                key: 'name', 
                label: 'Name', 
                icon: <FaUserCircle className="text-gray-500" /> 
              },
              { 
                key: 'email', 
                label: 'Email', 
                icon: <FaEnvelope className="text-gray-500" /> 
              },
              { 
                key: 'subject', 
                label: 'Subject', 
                icon: <FaFileAlt className="text-gray-500" /> 
              },
              { 
                key: 'date', 
                label: 'Date', 
                icon: <FaCalendarAlt className="text-gray-500" /> 
              },
              { 
                key: 'status', 
                label: 'Status', 
                render: (item) => item.status
              }
            ]}
            accentColor="border-l-cyan-500"
            theme={theme}
            type="contact"
          />
        );
      default:
        return (
          <>
            {/* Overview Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
              {statCards.slice(0, 4).map((card, index) => (
                <StatCard 
                  key={index}
                  title={card.title} 
                  value={card.value} 
                  icon={card.icon} 
                  color={card.color}
                  change={card.change}
                  theme={theme}
                />
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Line Chart */}
              <div className={`rounded-2xl border p-6 shadow-xl ${
                theme === 'dark' 
                  ? 'bg-gray-800/50 border-gray-700' 
                  : 'bg-white border-gray-200'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <h3 className={`text-xl font-bold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-800'
                  }`}>
                    Activity Overview
                  </h3>
                  <select className={`border rounded-lg px-3 py-1.5 text-sm ${
                    theme === 'dark'
                      ? 'bg-gray-800 border-gray-700 text-white'
                      : 'border-gray-300 bg-white text-gray-900'
                  }`}>
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 3 months</option>
                  </select>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={lineChartData}>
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
                    <Area 
                      type="monotone" 
                      dataKey="emergency" 
                      fill="#FF6B6B"
                      fillOpacity={0.3}
                      stroke="#FF6B6B" 
                      strokeWidth={2}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="training" 
                      fill="#4ECDC4"
                      fillOpacity={0.3}
                      stroke="#4ECDC4" 
                      strokeWidth={2}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="incident" 
                      fill="#FFD166"
                      fillOpacity={0.3}
                      stroke="#FFD166" 
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Pie Chart */}
              <div className={`rounded-2xl border p-6 shadow-xl ${
                theme === 'dark' 
                  ? 'bg-gray-800/50 border-gray-700' 
                  : 'bg-white border-gray-200'
              }`}>
                <h3 className={`text-xl font-bold mb-6 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-800'
                }`}>
                  Report Distribution
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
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
                <div className="grid grid-cols-2 gap-3 mt-6">
                  {pieData.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                      <span className={`text-sm ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {item.name}
                      </span>
                      <span className="ml-auto text-sm font-semibold">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Additional Stats and Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Additional Stats */}
              <div className="lg:col-span-2 grid grid-cols-2 gap-4">
                {statCards.slice(4).map((card, index) => (
                  <StatCard 
                    key={index}
                    title={card.title} 
                    value={card.value} 
                    icon={card.icon} 
                    color={card.color}
                    change={card.change}
                    theme={theme}
                  />
                ))}
              </div>

              {/* Recent Activity */}
              <div className={`rounded-2xl border p-6 shadow-xl ${
                theme === 'dark' 
                  ? 'bg-gray-800/50 border-gray-700' 
                  : 'bg-white border-gray-200'
              }`}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className={`text-xl font-bold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-800'
                  }`}>
                    Recent Activity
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
            </div>
          </>
        );
    }
  };

  if (loading) return <LoadingScreen theme={theme} />;
  if (error) return <ErrorScreen error={error} onRetry={fetchData} theme={theme} />;

  const NavButton = ({ item }) => (
    <button
      onClick={() => setActiveTab(item.id)}
      className={`flex items-center justify-between w-full px-4 py-3 rounded-xl transition-all duration-300 ${
        activeTab === item.id 
          ? theme === 'dark'
            ? "bg-gradient-to-r from-blue-900/30 to-blue-800/20 border border-blue-800 text-blue-400 shadow-lg"
            : "bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 text-blue-600 shadow-sm" 
          : theme === 'dark'
          ? "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
          : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
      }`}
    >
      <div className="flex items-center gap-3">
        {item.icon}
        <span className="font-medium">{item.label}</span>
      </div>
      {activeTab === item.id ? (
        <FaChevronRight className="text-blue-500" />
      ) : item.badge ? (
        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
          {item.badge}
        </span>
      ) : null}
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
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          navigationItems={navigationItems}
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
              <div className="p-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl shadow-lg">
                <FaShieldAlt className="text-2xl text-white" />
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent' 
                    : 'bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent'
                }`}>
                  Training Dashboard
                </h1>
                <p className={`text-xs ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  v2.0 • Admin Control Panel
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
            {navigationItems.map((item) => (
              <NavButton key={item.id} item={item} />
            ))}
          </nav>

          <div className={`p-6 border-t ${
            theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
          }`}>
            <div className={`p-4 rounded-xl ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-100'
            }`}>
              <h4 className={`font-semibold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-800'
              }`}>
                Quick Stats
              </h4>
              <p className={`text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {stats.totalReports} total reports • {stats.resolved} resolved
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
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
                    {activeTab === "overview" && "Training Dashboard"}
                    {activeTab === "emergency" && "Emergency Reports"}
                    {activeTab === "unit" && "Unit Status"}
                    {activeTab === "training" && "Training Requests"}
                    {activeTab === "incident" && "Incident Logs"}
                    {activeTab === "contacts" && "Contact Messages"}
                    {activeTab === "analytics" && "Analytics"}
                    {activeTab === "settings" && "Settings"}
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
                    {notifications}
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
                    placeholder="Search reports, incidents..."
                    className={`bg-transparent border-none outline-none w-32 lg:w-48 ${
                      theme === 'dark'
                        ? 'text-white placeholder-gray-500'
                        : 'text-gray-900 placeholder-gray-500'
                    }`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <FaUserCircle className={`text-2xl ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'}`} />
                  <div className="hidden md:block">
                    <p className={`font-medium ${
                      theme === 'dark' ? 'text-white' : 'text-gray-800'
                    }`}>
                      {localStorage.getItem("userEmail")?.split('@')[0] || "Admin User"}
                    </p>
                    <p className={`text-xs ${
                      theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                    }`}>
                      Administrator
                    </p>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-xl transition-all hover:shadow-lg"
                  >
                    <FaSignOutAlt />
                    <span className="hidden md:inline">Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="mb-16 lg:mb-0">
            {renderContent()}
          </div>

          {/* Footer */}
          <footer className={`mt-8 lg:mt-12 pt-6 lg:pt-8 border-t ${
            theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
          }`}>
            <div className={`text-center text-sm ${
              theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
            }`}>
              <p>© {new Date().getFullYear()} Emergency Training Management System • 24/7 Monitoring Active</p>
              <p className="mt-1">All communications are encrypted and secured • Version 2.0.1</p>
            </div>
          </footer>
        </main>
      </div>
    </ThemeContext.Provider>
  );
}