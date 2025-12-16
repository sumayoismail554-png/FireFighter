import React, { useState } from "react";
import {
  FaFireExtinguisher,
  FaAmbulance,
  FaTools,
  FaShieldAlt,
  FaSearch,
  FaFilter,
  FaPlus,
  FaCheckCircle,
  FaExclamationCircle,
  FaWrench,
  FaGasPump,
  FaCarBattery,
  FaTachometerAlt,
  FaCalendarAlt,
  FaUserCheck,
  FaHistory,
  FaChartLine,
  FaFileExport,
  FaEdit,
  FaTrash,
  FaEye,
  FaSync,
  FaBolt,
  FaWater,
  FaSatelliteDish,
  FaFirstAid,
  FaTruck
} from "react-icons/fa";
import { FiActivity, FiBarChart2, FiDownload } from "react-icons/fi";

const equipmentTypes = [
  { name: "Fire Trucks", icon: <FaFireExtinguisher />, color: "bg-red-500" },
  { name: "Ambulances", icon: <FaAmbulance />, color: "bg-green-500" },
  { name: "Rescue Vehicles", icon: <FaTruck />, color: "bg-blue-500" },
  { name: "HazMat Units", icon: <FaShieldAlt />, color: "bg-yellow-500" },
  { name: "Command Units", icon: <FaSatelliteDish />, color: "bg-purple-500" },
  { name: "Support Vehicles", icon: <FaTools />, color: "bg-gray-500" },
];

const equipmentStatus = [
  { status: "Available", color: "bg-green-100 text-green-600" },
  { status: "In Use", color: "bg-blue-100 text-blue-600" },
  { status: "Maintenance", color: "bg-yellow-100 text-yellow-600" },
  { status: "Repair", color: "bg-orange-100 text-orange-600" },
  { status: "Out of Service", color: "bg-red-100 text-red-600" },
  { status: "Reserved", color: "bg-purple-100 text-purple-600" },
];

const maintenanceStatus = [
  { status: "Up to Date", color: "bg-green-100 text-green-600" },
  { status: "Due Soon", color: "bg-yellow-100 text-yellow-600" },
  { status: "Overdue", color: "bg-red-100 text-red-600" },
  { status: "In Progress", color: "bg-blue-100 text-blue-600" },
];

const equipmentData = [
  {
    id: "TRUCK-001",
    name: "Ladder Truck 1",
    type: "Fire Trucks",
    status: "Available",
    location: "Station 1",
    lastService: "2024-02-15",
    nextService: "2024-03-15",
    maintenance: "Up to Date",
    fuel: 85,
    mileage: 12500,
    condition: "Excellent",
    assignedTo: "Alpha Team",
    capabilities: ["Aerial Ladder", "Pump", "Rescue Gear"]
  },
  {
    id: "AMB-001",
    name: "Ambulance 1",
    type: "Ambulances",
    status: "In Use",
    location: "Downtown",
    lastService: "2024-02-10",
    nextService: "2024-03-10",
    maintenance: "Due Soon",
    fuel: 65,
    mileage: 18500,
    condition: "Good",
    assignedTo: "Medical Unit 1",
    capabilities: ["Advanced Life Support", "Defibrillator", "Oxygen"]
  },
  {
    id: "RESCUE-001",
    name: "Heavy Rescue",
    type: "Rescue Vehicles",
    status: "Maintenance",
    location: "Station 2",
    lastService: "2024-01-20",
    nextService: "2024-02-20",
    maintenance: "In Progress",
    fuel: 0,
    mileage: 21500,
    condition: "Good",
    assignedTo: "Rescue Team 1",
    capabilities: ["Extrication Tools", "Air Bags", "Rope Rescue"]
  },
  {
    id: "HAZMAT-001",
    name: "HazMat Unit 1",
    type: "HazMat Units",
    status: "Available",
    location: "Station 3",
    lastService: "2024-02-01",
    nextService: "2024-03-01",
    maintenance: "Up to Date",
    fuel: 90,
    mileage: 9500,
    condition: "Excellent",
    assignedTo: "HazMat Team",
    capabilities: ["Chemical Detection", "Decontamination", "Containment"]
  },
  {
    id: "TRUCK-002",
    name: "Engine 3",
    type: "Fire Trucks",
    status: "In Use",
    location: "Industrial Zone",
    lastService: "2024-02-05",
    nextService: "2024-03-05",
    maintenance: "Overdue",
    fuel: 45,
    mileage: 27500,
    condition: "Fair",
    assignedTo: "Bravo Team",
    capabilities: ["Water Pump", "Hose Reels", "Foam System"]
  },
  {
    id: "COMMAND-001",
    name: "Command Unit 1",
    type: "Command Units",
    status: "Available",
    location: "HQ",
    lastService: "2024-01-15",
    nextService: "2024-02-15",
    maintenance: "Due Soon",
    fuel: 75,
    mileage: 12500,
    condition: "Good",
    assignedTo: "Command Staff",
    capabilities: ["Communications", "Mapping", "Incident Command"]
  },
  {
    id: "AMB-002",
    name: "Ambulance 2",
    type: "Ambulances",
    status: "Out of Service",
    location: "Station 1",
    lastService: "2024-01-25",
    nextService: "2024-02-25",
    maintenance: "In Progress",
    fuel: 0,
    mileage: 19500,
    condition: "Under Repair",
    assignedTo: "None",
    capabilities: ["Basic Life Support", "Stretcher", "First Aid"]
  },
  {
    id: "SUPPORT-001",
    name: "Support Truck 1",
    type: "Support Vehicles",
    status: "Reserved",
    location: "Station 2",
    lastService: "2024-02-20",
    nextService: "2024-03-20",
    maintenance: "Up to Date",
    fuel: 80,
    mileage: 8500,
    condition: "Excellent",
    assignedTo: "Charlie Team",
    capabilities: ["Equipment Transport", "Generator", "Lighting"]
  },
];

const equipmentStats = [
  { title: "Total Equipment", value: 48, change: "+3", trend: "up", icon: <FaTools />, color: "bg-blue-100 text-blue-600" },
  { title: "Available", value: 32, change: "+2", trend: "up", icon: <FaCheckCircle />, color: "bg-green-100 text-green-600" },
  { title: "In Maintenance", value: 8, change: "-1", trend: "down", icon: <FaWrench />, color: "bg-yellow-100 text-yellow-600" },
  { title: "Out of Service", value: 3, change: "+1", trend: "up", icon: <FaExclamationCircle />, color: "bg-red-100 text-red-600" },
];

export default function EquipmentDashboard() {
  const [selectedType, setSelectedType] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedMaintenance, setSelectedMaintenance] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  const filteredEquipment = equipmentData.filter(equipment => {
    return (
      (selectedType === "All" || equipment.type === selectedType) &&
      (selectedStatus === "All" || equipment.status === selectedStatus) &&
      (selectedMaintenance === "All" || equipment.maintenance === selectedMaintenance) &&
      (searchTerm === "" || 
        equipment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        equipment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        equipment.location.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Equipment Management</h1>
            <p className="text-gray-600 mt-2">Track and manage all emergency equipment and vehicles</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all">
              <FaPlus className="text-lg" />
              <span>Add Equipment</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <FaFileExport className="text-lg" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {equipmentStats.map((stat, index) => (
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
                    placeholder="Search equipment..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Equipment Type Filter */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Equipment Type</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedType("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedType === "All" 
                        ? "bg-blue-50 text-blue-600 font-medium" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    All Types
                  </button>
                  {equipmentTypes.map((type) => (
                    <button
                      key={type.name}
                      onClick={() => setSelectedType(type.name)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                        selectedType === type.name 
                          ? "bg-blue-50 text-blue-600 font-medium" 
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

              {/* Status Filter */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Status</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedStatus("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedStatus === "All" 
                        ? "bg-blue-50 text-blue-600 font-medium" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    All Statuses
                  </button>
                  {equipmentStatus.map((stat) => (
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

              {/* Maintenance Filter */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Maintenance</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedMaintenance("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedMaintenance === "All" 
                        ? "bg-blue-50 text-blue-600 font-medium" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    All Statuses
                  </button>
                  {maintenanceStatus.map((stat) => (
                    <button
                      key={stat.status}
                      onClick={() => setSelectedMaintenance(stat.status)}
                      className={`w-full px-3 py-2 rounded-lg transition-colors ${
                        selectedMaintenance === stat.status 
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

          {/* Maintenance Overview */}
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-lg font-bold mb-4">Maintenance Status</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Due for Service</span>
                <span className="font-bold">8</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>In Maintenance</span>
                <span className="font-bold">5</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Up to Date</span>
                <span className="font-bold">35</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Next 7 Days</span>
                <span className="font-bold">12</span>
              </div>
            </div>
          </div>
        </div>

        {/* Equipment List */}
        <div className="lg:col-span-3">
          {/* Header Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Equipment Inventory</h2>
                <p className="text-gray-600">{filteredEquipment.length} equipment found</p>
              </div>
              <div className="flex items-center space-x-3 mt-4 md:mt-0">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg ${
                      viewMode === "grid" 
                        ? "bg-blue-50 text-blue-600" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-lg ${
                      viewMode === "list" 
                        ? "bg-blue-50 text-blue-600" 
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
                  <FaSync />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {/* Equipment Grid/List */}
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredEquipment.map((equipment) => (
                  <div
                    key={equipment.id}
                    className="bg-gray-50 border border-gray-200 hover:border-blue-200 hover:shadow-md rounded-xl p-5 transition-all group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-bold text-gray-800">{equipment.id}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            equipmentStatus.find(s => s.status === equipment.status)?.color
                          }`}>
                            {equipment.status}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className={`p-2 rounded-lg ${
                            equipmentTypes.find(t => t.name === equipment.type)?.color
                          } text-white`}>
                            {equipmentTypes.find(t => t.name === equipment.type)?.icon}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{equipment.name}</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-sm text-gray-600">{equipment.type}</span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                maintenanceStatus.find(m => m.status === equipment.maintenance)?.color
                              }`}>
                                {equipment.maintenance}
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
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center space-x-2 text-gray-600">
                          <FaTachometerAlt className="text-sm" />
                          <span>{equipment.mileage.toLocaleString()} mi</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <FaGasPump className="text-sm" />
                          <span>{equipment.fuel}% fuel</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-sm text-gray-700">
                          <span className="font-medium">Location:</span> {equipment.location}
                        </div>
                        <div className="text-sm text-gray-700">
                          <span className="font-medium">Assigned:</span> {equipment.assignedTo}
                        </div>
                        <div className="text-sm text-gray-700">
                          <span className="font-medium">Condition:</span> {equipment.condition}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gray-200">
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            Next service: {equipment.nextService}
                          </div>
                          <div className="flex items-center space-x-2">
                            <button className="text-xs text-blue-600 hover:text-blue-700">
                              Details
                            </button>
                            <button className="text-xs text-green-600 hover:text-green-700">
                              Schedule
                            </button>
                          </div>
                        </div>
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
                      <th className="py-3 px-4 font-semibold text-gray-700">Equipment ID</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Name</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Type</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Status</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Location</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Fuel</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Maintenance</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredEquipment.map((equipment) => (
                      <tr key={equipment.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-800">{equipment.id}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className={`p-2 rounded ${
                              equipmentTypes.find(t => t.name === equipment.type)?.color
                            } text-white`}>
                              {equipmentTypes.find(t => t.name === equipment.type)?.icon}
                            </div>
                            <span>{equipment.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-700">{equipment.type}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            equipmentStatus.find(s => s.status === equipment.status)?.color
                          }`}>
                            {equipment.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-gray-700">{equipment.location}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${
                                  equipment.fuel > 70 ? 'bg-green-500' :
                                  equipment.fuel > 30 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${equipment.fuel}%` }}
                              ></div>
                            </div>
                            <span className="text-sm">{equipment.fuel}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            maintenanceStatus.find(m => m.status === equipment.maintenance)?.color
                          }`}>
                            {equipment.maintenance}
                          </span>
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

          {/* Maintenance Schedule */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Upcoming Maintenance</h2>
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                View Full Schedule
              </button>
            </div>
            <div className="space-y-4">
              {equipmentData
                .filter(e => e.maintenance === "Due Soon" || e.maintenance === "Overdue")
                .slice(0, 3)
                .map((equipment) => (
                  <div key={equipment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${
                        equipmentTypes.find(t => t.name === equipment.type)?.color
                      } text-white`}>
                        {equipmentTypes.find(t => t.name === equipment.type)?.icon}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">{equipment.name}</h4>
                        <p className="text-sm text-gray-600">{equipment.id} • {equipment.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        equipment.maintenance === "Overdue" 
                          ? "bg-red-100 text-red-600" 
                          : "bg-yellow-100 text-yellow-600"
                      }`}>
                        {equipment.maintenance}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Due: {equipment.nextService}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}