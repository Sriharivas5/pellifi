import React, { useState } from "react";
import { Search, Filter, Bell } from "lucide-react";
import Sidebar from "../../components/layout/Sidebar";

const ProfilesPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [ageRange, setAgeRange] = useState([30, 45]);
  const [selectedCastes, setSelectedCastes] = useState(["Caste name 1"]);
  const [selectedGender, setSelectedGender] = useState("Male");
  const [selectedStatus, setSelectedStatus] = useState("Available");
  const [startDate, setStartDate] = useState({ dd: "", mm: "", yyyy: "" });
  const [endDate, setEndDate] = useState({ dd: "", mm: "", yyyy: "" });

  const profilesData = [
    {
      id: 1,
      name: "Raj Malhotra",
      age: 30,
      caste: "Caste name",
      status: "Available",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "Anjali Sharma",
      age: 30,
      caste: "Caste name",
      status: "Available",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=461&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      name: "Raj Malhotra",
      age: 30,
      caste: "Caste name",
      status: "In Progress",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "Anjali Sharma",
      age: 30,
      caste: "Caste name",
      status: "Matched",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop&crop=face",
    },
    {
      id: 5,
      name: "Raj Malhotra",
      age: 30,
      caste: "Caste name",
      status: "Matched",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop&crop=face",
    },
    {
      id: 6,
      name: "Anjali Sharma",
      age: 30,
      caste: "Caste name",
      status: "In Progress",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop&crop=face",
    },
    {
      id: 7,
      name: "Raj Malhotra",
      age: 30,
      caste: "Caste name",
      status: "Matched",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=300&h=400&fit=crop&crop=face",
    },
    {
      id: 8,
      name: "Anjali Sharma",
      age: 30,
      caste: "Caste name",
      status: "In Progress",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=400&fit=crop&crop=face",
    },
    {
      id: 9,
      name: "Anjali Sharma",
      age: 30,
      caste: "Caste name",
      status: "Available",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=400&fit=crop&crop=face",
    },
    {
      id: 10,
      name: "Anjali Sharma",
      age: 30,
      caste: "Caste name",
      status: "In Progress",
      image: "https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=300&h=400&fit=crop&crop=face",
    },
    {
      id: 11,
      name: "Raj Malhotra",
      age: 30,
      caste: "Caste name",
      status: "Available",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&crop=face",
    },
    {
      id: 12,
      name: "Anjali Sharma",
      age: 30,
      caste: "Caste name",
      status: "Available",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=461&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const toggleCaste = (caste) => {
    setSelectedCastes((prev) =>
      prev.includes(caste) ? prev.filter((c) => c !== caste) : [...prev, caste]
    );
  };

  const applyFilters = () => {
    setFilterOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Available":
        return "bg-green-50 text-green-600 border border-green-200";
      case "Matched":
        return "bg-blue-50 text-blue-600 border border-blue-200";
      case "In Progress":
        return "bg-orange-50 text-orange-600 border border-orange-200";
      default:
        return "bg-gray-50 text-gray-600 border border-gray-200";
    }
  };

  const FilterPopup = () => (
    <div className="fixed top-15 right-50 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-600 uppercase tracking-wider">FILTER</h2>
          </div>
          <button
            onClick={() => setFilterOpen(false)}
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-96 overflow-y-auto">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Age</h3>
            <p className="text-sm text-gray-500 mb-4">25 - 50+</p>
            <div className="relative">
              <div className="flex justify-between mb-2">
                <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium">
                  {ageRange[0]}
                </span>
                <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium">
                  {ageRange[1]}
                </span>
              </div>
              <input
                type="range"
                min="25"
                max="50"
                value={ageRange[0]}
                onChange={(e) => setAgeRange([parseInt(e.target.value), ageRange[1]])}
                className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Caste</h3>
            <p className="text-sm text-gray-500 mb-4">Select your preferred caste</p>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {["Caste name 1", "Caste name 2", "Caste name 2"].map((caste, index) => (
                  <button
                    key={`${caste}-${index}`}
                    onClick={() => toggleCaste(caste)}
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      selectedCastes.includes(caste)
                        ? "bg-blue-100 text-blue-600 border border-blue-200"
                        : "bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200"
                    }`}
                  >
                    {caste}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {["Caste name 1", "Caste name 2", "Caste name 2"].map((caste, index) => (
                  <button
                    key={`${caste}-2-${index}`}
                    onClick={() => toggleCaste(`${caste}-2`)}
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      selectedCastes.includes(`${caste}-2`)
                        ? "bg-blue-100 text-blue-600 border border-blue-200"
                        : "bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200"
                    }`}
                  >
                    {caste}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Gender</h3>
            <p className="text-sm text-gray-500 mb-4">Select gender</p>
            <div className="flex gap-2">
              {["Male", "Female"].map((gender) => (
                <button
                  key={gender}
                  onClick={() => setSelectedGender(gender)}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    selectedGender === gender
                      ? "bg-blue-100 text-blue-600 border border-blue-200"
                      : "bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200"
                  }`}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Status</h3>
            <p className="text-sm text-gray-500 mb-4">Select status</p>
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {["Available", "Matched", "Unmarried"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      selectedStatus === status
                        ? "bg-blue-100 text-blue-600 border border-blue-200"
                        : "bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
              <div>
                <button
                  onClick={() => setSelectedStatus("In Progress")}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    selectedStatus === "In Progress"
                      ? "bg-blue-100 text-blue-600 border border-blue-200"
                      : "bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200"
                  }`}
                >
                  In Progress
                </button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Date</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-3">Select Start Date</p>
                <div className="grid grid-cols-3 gap-3">
                  <select
                    value={startDate.dd}
                    onChange={(e) => setStartDate((prev) => ({ ...prev, dd: e.target.value }))}
                    className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-600"
                  >
                    <option value="">DD</option>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                      <option key={day} value={day.toString().padStart(2, "0")}>
                        {day.toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                  <select
                    value={startDate.mm}
                    onChange={(e) => setStartDate((prev) => ({ ...prev, mm: e.target.value }))}
                    className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-600"
                  >
                    <option value="">MM</option>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                      <option key={month} value={month.toString().padStart(2, "0")}>
                        {month.toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                  <select
                    value={startDate.yyyy}
                    onChange={(e) => setStartDate((prev) => ({ ...prev, yyyy: e.target.value }))}
                    className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-600"
                  >
                    <option value="">YYYY</option>
                    {Array.from({ length: 50 }, (_, i) => new Date().getFullYear() - i).map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-3">Select the End Date</p>
                <div className="grid grid-cols-3 gap-3">
                  <select
                    value={endDate.dd}
                    onChange={(e) => setEndDate((prev) => ({ ...prev, dd: e.target.value }))}
                    className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-600"
                  >
                    <option value="">DD</option>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                      <option key={day} value={day.toString().padStart(2, "0")}>
                        {day.toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                  <select
                    value={endDate.mm}
                    onChange={(e) => setEndDate((prev) => ({ ...prev, mm: e.target.value }))}
                    className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-600"
                  >
                    <option value="">MM</option>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                      <option key={month} value={month.toString().padStart(2, "0")}>
                        {month.toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                  <select
                    value={endDate.yyyy}
                    onChange={(e) => setEndDate((prev) => ({ ...prev, yyyy: e.target.value }))}
                    className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-600"
                  >
                    <option value="">YYYY</option>
                    {Array.from({ length: 50 }, (_, i) => new Date().getFullYear() - i).map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200">
          <button
            onClick={applyFilters}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center gap-2"
          >
            <span>✓</span>
            Apply Filter
          </button>
        </div>
      </div>
    </div>
  );

  const ProfileCard = ({ profile }) => (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={profile.image}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-lg mb-2">{profile.name}</h3>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Age: {profile.age}</span>
          <span
            className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
              profile.status
            )}`}
          >
            {profile.status}
          </span>
        </div>
        <p className="text-sm text-gray-600">Caste: {profile.caste}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar />
        <div className="h-screen overflow-y-scroll w-full">
          <div className="w-full bg-white border-b border-gray-200 px-6 py-3 h-[8vh] z-10">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">Pages / Profiles</div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="relative">
                  <button
                    onClick={() => setFilterOpen(!filterOpen)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <Filter className="w-4 h-4" />
                    Filter
                  </button>
                </div>

                <Bell className="w-5 h-5 text-gray-400" />
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
              </div>
            </div>
          </div>
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Profiles</h1>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-black"></div>
                <h2 className="font-semibold text-gray-900">All Profiles</h2>
                <span className="text-gray-500 text-sm">120</span>
              </div>

              <div className="grid grid-cols-4 gap-6">
                {profilesData.map((profile) => (
                  <ProfileCard key={profile.id} profile={profile} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {filterOpen && <FilterPopup />}
    </div>
  );
};

export default ProfilesPage;