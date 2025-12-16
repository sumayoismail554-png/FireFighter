import React, { useState } from "react";
import {
  FaFireExtinguisher,
  FaAmbulance,
  FaFirstAid,
  FaExclamationTriangle,
  FaSearch,
  FaFilter,
  FaSortAmountDown,
  FaPlus,
  FaMapMarkerAlt,
  FaClock,
  FaUsers,
  FaChartLine,
  FaFileExport,
  FaEye,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaTimesCircle,
  FaPlayCircle,
  FaPauseCircle,
  FaPhoneAlt,
  FaUserMd,
  FaCarCrash,
  FaWater,
  FaSkullCrossbones,
  FaBuilding,
  FaHome,
  FaRoad
} from "react-icons/fa";
import { FiActivity, FiBarChart2, FiDownload } from "react-icons/fi";

const incidentTypes = [
  { name: "Fire", icon: <FaFireExtinguisher />, color: "bg-red-500" },
  { name: "Medical", icon: <FaFirstAid />, color: "bg-green-500" },
  { name: "Rescue", icon: <FaAmbulance />, color: "bg-blue-500" },
  { name: "Hazard", icon: <FaExclamationTriangle />, color: "bg-yellow-500" },
  { name: "Accident", icon: <FaCarCrash />, color: "bg-orange-500" },
  { name: "Flood", icon: <FaWater />, color: "bg-cyan-500" },
  { name: "Chemical", icon: <FaSkullCrossbones />, color: "bg-purple-500" },
  { name: "Structural", icon: <FaBuilding />, color: "bg-gray-500" },
];

const incidentSeverity = [
  { level: "Critical", color: "bg-red-600", text: "text-red-600", bg: "bg-red-100" },
  { level: "High", color: "bg-orange-500", text: "text-orange-600", bg: "bg-orange-100" },
  { level: "Medium", color: "bg-yellow-500", text: "text-yellow-600", bg: "bg-yellow-100" },
  { level: "Low", color: "bg-green-500", text: "text-green-600", bg: "bg-green-100" },
];

const incidentStatus = [
  { status: "Reported", color: "bg-blue-100 text-blue-600" },
  { status: "Dispatched", color: "bg-purple-100 text-purple-600" },
  { status: "En Route", color: "bg-yellow-100 text-yellow-600" },
  { status: "On Scene", color: "bg-orange-100 text-orange-600" },
  { status: "In Progress", color: "bg-red-100 text-red-600" },
  { status: "Stabilized", color: "bg-green-100 text-green-600" },
  { status: "Resolved", color: "bg-emerald-100 text-emerald-600" },
  { status: "Closed", color: "bg-gray-100 text-gray-600" },
];

const incidentsData = [
  {
    id: "INC-2024-001",
    type: "Fire",
    severity: "Critical",
    location: "Downtown Tower, Floor 23",
    address: "123 Main St, Downtown",
    status: "In Progress",
    reported: "10:30 AM",
    eta: "5 min",
    responders: ["Alpha Team", "Bravo Team"],
    casualties: 0,
    equipment: ["Ladder 1", "Engine 3", "Rescue 2"],
    description: "Structural fire reported on 23rd floor. Multiple units responding.",
    priority: 1
  },
  {
    id: "INC-2024-002",
    type: "Medical",
    severity: "High",
    location: "Uptown Mall",
    address: "456 Mall Road, Uptown",
    status: "On Scene",
    reported: "10:15 AM",
    eta: "Arrived",
    responders: ["Medical Unit 1"],
    casualties: 2,
    equipment: ["Ambulance 1"],
    description: "Cardiac arrest reported near food court.",
    priority: 2
  },
  {
    id: "INC-2024-003",
    type: "Rescue",
    severity: "Medium",
    location: "Riverside Bridge",
    address: "Riverside Drive",
    status: "En Route",
    reported: "10:00 AM",
    eta: "8 min",
    responders: ["Rescue Team 1"],
    casualties: 1,
    equipment: ["Rescue Boat 1", "Ambulance 2"],
    description: "Water rescue required. Person stranded on bridge pillar.",
    priority: 3
  },
  {
    id: "INC-2024-004",
    type: "Hazard",
    severity: "Low",
    location: "Industrial Zone",
    address: "789 Factory Road",
    status: "Dispatched",
    reported: "9:45 AM",
    eta: "12 min",
    responders: ["HazMat Team"],
    casualties: 0,
    equipment: ["HazMat Unit 1"],
    description: "Chemical spill reported. Small leak from storage tank.",
    priority: 4
  },
  {
    id: "INC-2024-005",
    type: "Accident",
    severity: "High",
    location: "Highway 101",
    address: "Mile Marker 45",
    status: "Stabilized",
    reported: "9:30 AM",
    eta: "Arrived",
    responders: ["Alpha Team", "Medical Unit 2"],
    casualties: 3,
    equipment: ["Engine 2", "Ambulance 3"],
    description: "Multi-vehicle collision. Two lanes blocked.",
    priority: 2
  },
  {
    id: "INC-2024-006",
    type: "Structural",
    severity: "Critical",
    location: "Residential Complex B",
    address: "321 Oak Street",
    status: "Reported",
    reported: "9:15 AM",
    eta: "15 min",
    responders: ["Charlie Team"],
    casualties: 0,
    equipment: ["Engine 1", "Ladder 2"],
    description: "Partial building collapse reported.",
    priority: 1
  },
  {
    id: "INC-2024-007",
    type: "Flood",
    severity: "Medium",
    location: "Riverbank Apartments",
    address: "555 River Road",
    status: "Resolved",
    reported: "8:45 AM",
    eta: "Arrived",
    responders: ["Rescue Team 2"],
    casualties: 0,
    equipment: ["Rescue Boat 2"],
    description: "Basement flooding. Water extraction completed.",
    priority: 3
  },
  {
    id: "INC-2024-008",
    type: "Chemical",
    severity: "High",
    location: "Chemical Plant",
    address: "999 Industrial Ave",
    status: "Closed",
    reported: "8:00 AM",
    eta: "Arrived",
    responders: ["HazMat Team", "Bravo Team"],
    casualties: 0,
    equipment: ["HazMat Unit 1", "Decon Unit"],
    description: "Gas leak contained and secured.",
    priority: 2
  },
];

const incidentStats = [
  { title: "Active Incidents", value: 6, change: "+2", trend: "up", icon: <FiActivity />, color: "bg-red-100 text-red-600" },
  { title: "Responders Active", value: 42, change: "+8", trend: "up", icon: <FaUsers />, color: "bg-blue-100 text-blue-600" },
  { title: "Avg Response Time", value: "8.2 min", change: "-1.3", trend: "down", icon: <FaClock />, color: "bg-green-100 text-green-600" },
  { title: "Resolved Today", value: 12, change: "+4", trend: "up", icon: <FaCheckCircle />, color: "bg-emerald-100 text-emerald-600" },
];

export default function IncidentsDashboard() {
  const [selectedType, setSelectedType] = useState("All");
  const [selectedSeverity, setSelectedSeverity] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [selectedIncident, setSelectedIncident] = useState(null);

  const filteredIncidents = incidentsData.filter(incident => {
    return (
      (selectedType === "All" || incident.type === selectedType) &&
      (selectedSeverity === "All" || incident.severity === selectedSeverity) &&
      (selectedStatus === "All" || incident.status === selectedStatus) &&
      (searchTerm === "" || 
        incident.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        incident.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        incident.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  const getSeverityColor = (severity) => {
    const sev = incidentSeverity.find(s => s.level === severity);
    return sev ? sev.color : "bg-gray-500";
  };

  const getStatusColor = (status) => {
    const stat = incidentStatus.find(s => s.status === status);
    return stat ? stat.color : "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Incidents Management</h1>
            <p className="text-gray-600 mt-2">Monitor and manage all emergency incidents in real-time</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg hover:shadow-lg transition-all">
              <FaPlus className="text-lg" />
              <span>New Incident</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <FaFileExport className="text-lg" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {incidentStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-lg ${stat.color.split(' ')[0]}`}>
                  {stat.icon}
                </div>
                <div className={`flex items-center space-x-1 text-sm font-medium ${
                  stat.trend === "up" ? "text-green-600" : "text-red-600"
                }`}>
                  <span>{stat.change}</span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl md:text-3xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-gray-600 mt-1">{stat.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Search */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Search & Filter</h3>
            <div className="space-y-6">
              <div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaSearch className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search incidents..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Incident Type Filter */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Incident Type</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedType("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedType === "All" 
                        ? "bg-red-50 text-red-600 font-medium" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    All Types
                  </button>
                  {incidentTypes.map((type) => (
                    <button
                      key={type.name}
                      onClick={() => setSelectedType(type.name)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                        selectedType === type.name 
                          ? "bg-red-50 text-red-600 font-medium" 
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <div className={`p-2 rounded ${type.color} text-white`}>
                        {type.icon}
                      </div>
                      <span>{type.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Severity Filter */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Severity Level</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedSeverity("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedSeverity === "All" 
                        ? "bg-red-50 text-red-600 font-medium" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    All Severities
                  </button>
                  {incidentSeverity.map((sev) => (
                    <button
                      key={sev.level}
                      onClick={() => setSelectedSeverity(sev.level)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                        selectedSeverity === sev.level 
                          ? `${sev.bg} ${sev.text} font-medium` 
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-full ${sev.color}`}></div>
                      <span>{sev.level}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Status Filter */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Status</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedStatus("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedStatus === "All" 
                        ? "bg-red-50 text-red-600 font-medium" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    All Statuses
                  </button>
                  {incidentStatus.map((stat) => (
                    <button
                      key={stat.status}
                      onClick={() => setSelectedStatus(stat.status)}
                      className={`w-full px-3 py-2 rounded-lg transition-colors ${
                        selectedStatus === stat.status 
                          ? `${stat.color} font-medium` 
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {stat.status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-lg font-bold mb-4">Quick Overview</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Critical Incidents</span>
                <span className="font-bold">2</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Avg Response Time</span>
                <span className="font-bold">8.2min</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Active Responders</span>
                <span className="font-bold">42</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Today's Incidents</span>
                <span className="font-bold">18</span>
              </div>
            </div>
          </div>
        </div>

        {/* Incidents List */}
        <div className="lg:col-span-3">
          {/* Header Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Active Incidents</h2>
                <p className="text-gray-600">{filteredIncidents.length} incidents found</p>
              </div>
              <div className="flex items-center space-x-3 mt-4 md:mt-0">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg ${
                      viewMode === "grid" 
                        ? "bg-red-50 text-red-600" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-lg ${
                      viewMode === "list" 
                        ? "bg-red-50 text-red-600" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    List
                  </button>
                </div>
                <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-800">
                  <FaFilter />
                  <span>Advanced</span>
                </button>
                <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-800">
                  <FaSortAmountDown />
                  <span>Sort</span>
                </button>
              </div>
            </div>

            {/* Incidents Grid/List */}
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredIncidents.map((incident) => (
                  <div
                    key={incident.id}
                    className="bg-gray-50 border border-gray-200 hover:border-red-200 hover:shadow-md rounded-xl p-5 transition-all group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-bold text-gray-800">{incident.id}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(incident.status)}`}>
                            {incident.status}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className={`p-2 rounded-lg ${incidentTypes.find(t => t.name === incident.type)?.color} text-white`}>
                            {incidentTypes.find(t => t.name === incident.type)?.icon}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{incident.type} Incident</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                incidentSeverity.find(s => s.level === incident.severity)?.bg
                              } ${incidentSeverity.find(s => s.level === incident.severity)?.text}`}>
                                {incident.severity}
                              </span>
                              <span className="flex items-center space-x-1 text-sm text-gray-600">
                                <FaClock className="text-xs" />
                                <span>{incident.reported}</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1 text-blue-600 hover:text-blue-700">
                          <FaEye />
                        </button>
                        <button className="p-1 text-green-600 hover:text-green-700">
                          <FaEdit />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <FaMapMarkerAlt className="text-sm" />
                        <span className="text-sm">{incident.location}</span>
                      </div>
                      <p className="text-gray-700 text-sm line-clamp-2">{incident.description}</p>
                      
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <FaUsers className="text-xs" />
                            <span>{incident.responders.length} teams</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaUserMd className="text-xs" />
                            <span>{incident.casualties} casualties</span>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-red-600">{incident.eta}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-100 text-left">
                      <th className="py-3 px-4 font-semibold text-gray-700">Incident ID</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Type</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Severity</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Location</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Status</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">ETA</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredIncidents.map((incident) => (
                      <tr key={incident.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-800">{incident.id}</div>
                          <div className="text-xs text-gray-500">{incident.reported}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className={`p-2 rounded ${incidentTypes.find(t => t.name === incident.type)?.color} text-white`}>
                              {incidentTypes.find(t => t.name === incident.type)?.icon}
                            </div>
                            <span>{incident.type}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            incidentSeverity.find(s => s.level === incident.severity)?.bg
                          } ${incidentSeverity.find(s => s.level === incident.severity)?.text}`}>
                            {incident.severity}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="max-w-xs truncate" title={incident.location}>
                            {incident.location}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(incident.status)}`}>
                            {incident.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium">{incident.eta}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <button className="p-1 text-blue-600 hover:text-blue-700">
                              <FaEye />
                            </button>
                            <button className="p-1 text-green-600 hover:text-green-700">
                              <FaEdit />
                            </button>
                            <button className="p-1 text-red-600 hover:text-red-700">
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Map Overview Placeholder */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Incidents Map</h2>
              <button className="text-red-600 hover:text-red-700 font-medium">
                View Full Map
              </button>
            </div>
            <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <FaMapMarkerAlt className="text-4xl text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">Interactive map showing incident locations</p>
                <p className="text-gray-500 text-sm mt-1">(Map integration would appear here)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}