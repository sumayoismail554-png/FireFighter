import React, { useState } from "react";
import {
  FaUsers,
  FaUser,
  FaUserCheck,
  FaUserClock,
  FaUserSlash,
  FaSearch,
  FaFilter,
  FaPlus,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaChartLine,
  FaFileExport,
  FaEdit,
  FaTrash,
  FaEye,
  FaMedal,
  FaAward,
  FaShieldAlt,
  FaFirstAid,
  FaFireExtinguisher,
  FaWater,
  FaExclamationTriangle,
  FaTruck,
  FaHeadset,
  FaStethoscope
} from "react-icons/fa";
import { FiActivity, FiBarChart2, FiDownload } from "react-icons/fi";

const teamTypes = [
  { name: "Fire", icon: <FaFireExtinguisher />, color: "bg-red-500" },
  { name: "Rescue", icon: <FaWater />, color: "bg-blue-500" },
  { name: "Medical", icon: <FaFirstAid />, color: "bg-green-500" },
  { name: "HazMat", icon: <FaExclamationTriangle />, color: "bg-yellow-500" },
  { name: "Technical", icon: <FaTruck />, color: "bg-orange-500" },
  { name: "Command", icon: <FaHeadset />, color: "bg-purple-500" },
];

const teamStatus = [
  { status: "On Duty", color: "bg-red-100 text-red-600" },
  { status: "Available", color: "bg-green-100 text-green-600" },
  { status: "On Break", color: "bg-yellow-100 text-yellow-600" },
  { status: "Training", color: "bg-blue-100 text-blue-600" },
  { status: "Off Duty", color: "bg-gray-100 text-gray-600" },
  { status: "On Leave", color: "bg-purple-100 text-purple-600" },
];

const certificationLevels = [
  { level: "Advanced", color: "bg-red-100 text-red-600" },
  { level: "Intermediate", color: "bg-orange-100 text-orange-600" },
  { level: "Basic", color: "bg-green-100 text-green-600" },
  { level: "Trainee", color: "bg-blue-100 text-blue-600" },
];

const teamsData = [
  {
    id: "TEAM-001",
    name: "Alpha Team",
    type: "Fire",
    status: "On Duty",
    location: "Station 1",
    leader: "Chief Anderson",
    members: 6,
    available: 5,
    certification: "Advanced",
    responseTime: "4.2 min",
    lastActivity: "Active now",
    specialties: ["Structural Fire", "HazMat", "Rescue"],
    equipment: ["Ladder 1", "Engine 3"],
    shift: "Day Shift (08:00-20:00)"
  },
  {
    id: "TEAM-002",
    name: "Bravo Team",
    type: "Rescue",
    status: "Available",
    location: "Station 2",
    leader: "Capt. Martinez",
    members: 5,
    available: 4,
    certification: "Advanced",
    responseTime: "5.8 min",
    lastActivity: "15 min ago",
    specialties: ["Water Rescue", "Rope Access", "Confined Space"],
    equipment: ["Rescue Boat 1", "Truck 2"],
    shift: "Night Shift (20:00-08:00)"
  },
  {
    id: "TEAM-003",
    name: "Charlie Team",
    type: "Medical",
    status: "On Break",
    location: "Station 3",
    leader: "Dr. Williams",
    members: 4,
    available: 2,
    certification: "Intermediate",
    responseTime: "6.5 min",
    lastActivity: "30 min ago",
    specialties: ["Trauma Care", "Cardiac", "Pediatrics"],
    equipment: ["Ambulance 1", "Medical Unit"],
    shift: "Day Shift (08:00-20:00)"
  },
  {
    id: "TEAM-004",
    name: "Delta Team",
    type: "HazMat",
    status: "Training",
    location: "HQ",
    leader: "Dr. Chen",
    members: 7,
    available: 0,
    certification: "Advanced",
    responseTime: "8.1 min",
    lastActivity: "1 hour ago",
    specialties: ["Chemical Response", "Radiation", "Decontamination"],
    equipment: ["HazMat Unit", "Decon Trailer"],
    shift: "Variable"
  },
  {
    id: "TEAM-005",
    name: "Echo Team",
    type: "Technical",
    status: "Off Duty",
    location: "Station 1",
    leader: "Tech Officer Lee",
    members: 3,
    available: 0,
    certification: "Intermediate",
    responseTime: "7.3 min",
    lastActivity: "2 hours ago",
    specialties: ["Drone Ops", "Communication", "Tech Support"],
    equipment: ["Drone Fleet", "Command Unit"],
    shift: "On Call"
  },
  {
    id: "TEAM-006",
    name: "Foxtrot Team",
    type: "Command",
    status: "On Duty",
    location: "Command Center",
    leader: "Commander Smith",
    members: 4,
    available: 3,
    certification: "Advanced",
    responseTime: "3.8 min",
    lastActivity: "Active now",
    specialties: ["Incident Command", "Coordination", "Strategy"],
    equipment: ["Command Vehicle", "Mobile HQ"],
    shift: "Day Shift (08:00-20:00)"
  },
  {
    id: "TEAM-007",
    name: "Golf Team",
    type: "Fire",
    status: "Available",
    location: "Station 2",
    leader: "Lt. Brown",
    members: 5,
    available: 5,
    certification: "Basic",
    responseTime: "9.2 min",
    lastActivity: "45 min ago",
    specialties: ["Wildfire", "Brush Fire", "Forestry"],
    equipment: ["Engine 2", "Brush Truck"],
    shift: "Day Shift (08:00-20:00)"
  },
  {
    id: "TEAM-008",
    name: "Hotel Team",
    type: "Medical",
    status: "On Leave",
    location: "Station 3",
    leader: "Nurse Garcia",
    members: 3,
    available: 0,
    certification: "Trainee",
    responseTime: "10.5 min",
    lastActivity: "4 hours ago",
    specialties: ["First Response", "Triage", "Evacuation"],
    equipment: ["Rapid Response Vehicle"],
    shift: "Weekends Only"
  },
];

const teamStats = [
  { title: "Total Teams", value: 12, change: "+2", trend: "up", icon: <FaUsers />, color: "bg-red-100 text-red-600" },
  { title: "Active Members", value: 42, change: "+8", trend: "up", icon: <FaUserCheck />, color: "bg-green-100 text-green-600" },
  { title: "On Duty", value: 8, change: "+1", trend: "up", icon: <FaUserClock />, color: "bg-blue-100 text-blue-600" },
  { title: "Available", value: 5, change: "-2", trend: "down", icon: <FaUser />, color: "bg-emerald-100 text-emerald-600" },
];

export default function TeamsDashboard() {
  const [selectedType, setSelectedType] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedCertification, setSelectedCertification] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  const filteredTeams = teamsData.filter(team => {
    return (
      (selectedType === "All" || team.type === selectedType) &&
      (selectedStatus === "All" || team.status === selectedStatus) &&
      (selectedCertification === "All" || team.certification === selectedCertification) &&
      (searchTerm === "" || 
        team.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        team.leader.toLowerCase().includes(searchTerm.toLowerCase()) ||
        team.location.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Teams Management</h1>
            <p className="text-gray-600 mt-2">Manage and monitor emergency response teams</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg hover:shadow-lg transition-all">
              <FaPlus className="text-lg" />
              <span>Add Team</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <FaFileExport className="text-lg" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {teamStats.map((stat, index) => (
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
                    placeholder="Search teams..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Team Type Filter */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Team Type</h4>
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
                  {teamTypes.map((type) => (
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
                  {teamStatus.map((stat) => (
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

              {/* Certification Filter */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Certification</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCertification("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCertification === "All" 
                        ? "bg-red-50 text-red-600 font-medium" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    All Levels
                  </button>
                  {certificationLevels.map((cert) => (
                    <button
                      key={cert.level}
                      onClick={() => setSelectedCertification(cert.level)}
                      className={`w-full px-3 py-2 rounded-lg transition-colors ${
                        selectedCertification === cert.level 
                          ? `${cert.color} font-medium` 
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {cert.level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Team Performance */}
          <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-lg font-bold mb-4">Team Performance</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Avg Response Time</span>
                <span className="font-bold">6.7min</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Teams On Duty</span>
                <span className="font-bold">8</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Certified Teams</span>
                <span className="font-bold">9</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <span>Active Incidents</span>
                <span className="font-bold">5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Teams List */}
        <div className="lg:col-span-3">
          {/* Header Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Response Teams</h2>
                <p className="text-gray-600">{filteredTeams.length} teams found</p>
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
                  <FaChartLine />
                  <span>Metrics</span>
                </button>
              </div>
            </div>

            {/* Teams Grid/List */}
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTeams.map((team) => (
                  <div
                    key={team.id}
                    className="bg-gray-50 border border-gray-200 hover:border-red-200 hover:shadow-md rounded-xl p-5 transition-all group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-bold text-gray-800">{team.name}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            teamStatus.find(s => s.status === team.status)?.color
                          }`}>
                            {team.status}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className={`p-2 rounded-lg ${
                            teamTypes.find(t => t.name === team.type)?.color
                          } text-white`}>
                            {teamTypes.find(t => t.name === team.type)?.icon}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{team.type} Team</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                certificationLevels.find(c => c.level === team.certification)?.color
                              }`}>
                                {team.certification}
                              </span>
                              <span className="flex items-center space-x-1 text-sm text-gray-600">
                                <FaClock className="text-xs" />
                                <span>{team.responseTime} avg</span>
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
                        <span className="text-sm">{team.location}</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-gray-700">
                            <span className="font-medium">Leader:</span> {team.leader}
                          </p>
                          <p className="text-gray-700">
                            <span className="font-medium">Members:</span> {team.available}/{team.members}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-700">
                            <span className="font-medium">Shift:</span> {team.shift}
                          </p>
                          <p className="text-gray-700">
                            <span className="font-medium">Last Active:</span> {team.lastActivity}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm text-gray-700">
                          <span className="font-medium">Specialties:</span> {team.specialties.join(", ")}
                        </p>
                        <p className="text-sm text-gray-700">
                          <span className="font-medium">Equipment:</span> {team.equipment.join(", ")}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-gray-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <button className="text-xs text-blue-600 hover:text-blue-700">
                              View Details
                            </button>
                            <button className="text-xs text-green-600 hover:text-green-700">
                              Assign Task
                            </button>
                          </div>
                          <div className="text-sm font-medium text-red-600">
                            {team.available > 0 ? "Available" : "Unavailable"}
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
                      <th className="py-3 px-4 font-semibold text-gray-700">Team ID</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Name</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Type</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Status</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Location</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Members</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Response Time</th>
                      <th className="py-3 px-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredTeams.map((team) => (
                      <tr key={team.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-800">{team.id}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className={`p-2 rounded ${
                              teamTypes.find(t => t.name === team.type)?.color
                            } text-white`}>
                              {teamTypes.find(t => t.name === team.type)?.icon}
                            </div>
                            <div>
                              <div className="font-medium text-gray-800">{team.name}</div>
                              <div className="text-xs text-gray-500">{team.leader}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-700">{team.type}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            teamStatus.find(s => s.status === team.status)?.color
                          }`}>
                            {team.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-gray-700">{team.location}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-700">{team.available}/{team.members}</span>
                            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${
                                  (team.available / team.members) > 0.7 ? 'bg-green-500' :
                                  (team.available / team.members) > 0.3 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${(team.available / team.members) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium">{team.responseTime}</span>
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

          {/* Team Availability */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Team Availability</h2>
              <button className="text-red-600 hover:text-red-700 font-medium">
                View Schedule
              </button>
            </div>
            <div className="space-y-4">
              {filteredTeams
                .filter(team => team.status === "On Duty" || team.status === "Available")
                .slice(0, 3)
                .map((team) => (
                  <div key={team.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${
                        teamTypes.find(t => t.name === team.type)?.color
                      } text-white`}>
                        {teamTypes.find(t => t.name === team.type)?.icon}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">{team.name}</h4>
                        <p className="text-sm text-gray-600">{team.leader} • {team.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        team.status === "On Duty" 
                          ? "bg-red-100 text-red-600" 
                          : "bg-green-100 text-green-600"
                      }`}>
                        {team.status}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {team.available}/{team.members} available • {team.responseTime} avg
                      </p>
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