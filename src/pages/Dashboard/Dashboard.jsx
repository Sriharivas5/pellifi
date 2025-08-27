import React, { useState } from "react";
import { MoreHorizontal, Plus, Bell } from "lucide-react";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

const Dashboard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [resultsPerPage, setResultsPerPage] = useState(10);

  const pendingData = [
    {
      id: 1,
      name: "Name",
      status: "Pending",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "Name",
      status: "Pending",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "Name",
      status: "Pending",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "Name",
      status: "Pending",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
    },
  ];

  const submittedData = [
    {
      id: 1,
      name: "Name",
      status: "Form Submitted",
      action: "Verify",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "Name",
      status: "Form Submitted",
      action: "Verify",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "Name",
      status: "Form Submitted",
      action: "Verify",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "Name",
      status: "Form Submitted",
      action: "Verify",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
    },
  ];

  const allRecentProfiles = [
    {
      id: 1,
      name: "Emma Johnson",
      type: "Bride",
      cast: "European",
      religion: "Christian",
      location: "New York",
      status: "Matched",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "James Smith",
      type: "Groom",
      cast: "Asian",
      religion: "Buddhist",
      location: "California",
      status: "In Progress",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "Sophia Williams",
      type: "Bride",
      cast: "Hispanic",
      religion: "Catholic",
      location: "Texas",
      status: "Matched",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "Michael Brown",
      type: "Groom",
      cast: "African",
      religion: "Muslim",
      location: "Florida",
      status: "In Progress",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 5,
      name: "Olivia Davis",
      type: "Bride",
      cast: "Middle Eastern",
      religion: "Jewish",
      location: "Illinois",
      status: "Matched",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 6,
      name: "William Miller",
      type: "Groom",
      cast: "European",
      religion: "Christian",
      location: "Ohio",
      status: "In Progress",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 7,
      name: "Ava Wilson",
      type: "Bride",
      cast: "Asian",
      religion: "Hindu",
      location: "Georgia",
      status: "Matched",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 8,
      name: "Benjamin Taylor",
      type: "Groom",
      cast: "Hispanic",
      religion: "Catholic",
      location: "Washington",
      status: "In Progress",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 9,
      name: "Isabella Anderson",
      type: "Bride",
      cast: "African",
      religion: "Christian",
      location: "Michigan",
      status: "Matched",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 10,
      name: "Lucas Thomas",
      type: "Groom",
      cast: "Middle Eastern",
      religion: "Muslim",
      location: "Virginia",
      status: "In Progress",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 11,
      name: "Mia Jackson",
      type: "Bride",
      cast: "European",
      religion: "Jewish",
      location: "Pennsylvania",
      status: "Matched",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 12,
      name: "Henry White",
      type: "Groom",
      cast: "Asian",
      religion: "Buddhist",
      location: "Arizona",
      status: "In Progress",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 13,
      name: "Charlotte Harris",
      type: "Bride",
      cast: "Hispanic",
      religion: "Christian",
      location: "Colorado",
      status: "Matched",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 14,
      name: "Alexander Martin",
      type: "Groom",
      cast: "African",
      religion: "Hindu",
      location: "Oregon",
      status: "In Progress",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    },
    {
      id: 15,
      name: "Amelia Thompson",
      type: "Bride",
      cast: "Middle Eastern",
      religion: "Catholic",
      location: "Nervada",
      status: "Matched",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    },
  ];

  const totalPages = Math.ceil(allRecentProfiles.length / resultsPerPage);
  const startIndex = (currentPage - 1) * resultsPerPage;
  const endIndex = startIndex + resultsPerPage;
  const currentProfiles = allRecentProfiles.slice(startIndex, endIndex);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleResultsPerPageChange = (e) => {
    setResultsPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pageNumbers.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pageNumbers.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }

    return pageNumbers;
  };

  const StatCard = ({ icon, title, value, subtitle, color = "blue" }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center justify-center gap-4">
          <div className="w-2">{icon}</div>
          <span className="text-gray-600 text-sm font-medium">{title}</span>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreHorizontal size={16} />
        </button>
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">
        {value}
        {subtitle && (
          <span className="text-lg text-gray-400 font-normal">/{subtitle}</span>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex">
      <Sidebar />
      <div className="h-screen overflow-y-scroll w-full bg-gray-50">
        <Navbar />
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Welcome, Name!</h1>
            <button className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium">
              <Plus size={16} />
              Create Profile
            </button>
          </div>

          <div className="grid grid-cols-5 gap-6 mb-8">
            <StatCard
              icon="👥"
              title="Total Profiles"
              value="10"
              subtitle="2000"
              color="blue"
            />
            <StatCard icon="👰" title="Brides" value="1000" color="blue" />
            <StatCard icon="🤵" title="Grooms" value="1000" color="blue" />
            <StatCard icon="💚" title="Matched" value="1200" color="green" />
            <StatCard
              icon="⏳"
              title="In Progress"
              value="800"
              color="yellow"
            />
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <h3 className="font-semibold text-gray-900">
                    Pending{" "}
                    <span className="text-gray-500 font-normal">
                      (Form filling)
                    </span>
                  </h3>
                </div>
              </div>
              <div className="overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        No.
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Photo
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {pendingData.map((item) => (
                      <tr key={item.id}>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {item.id}
                        </td>
                        <td className="px-6 py-4">
                          <img
                            src={item.avatar}
                            alt="Profile"
                            className="w-8 h-8 rounded-full"
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {item.name}
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex px-3 py-1 rounded-lg text-md font-medium bg-[#E65C47] text-red-100 border ">
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <h3 className="font-semibold text-gray-900">
                    Submitted{" "}
                    <span className="text-gray-500 font-normal">(Forms)</span>
                  </h3>
                </div>
              </div>
              <div className="overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        No.
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Photo
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Action Required
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {submittedData.map((item) => (
                      <tr key={item.id}>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {item.id}
                        </td>
                        <td className="px-6 py-4">
                          <img
                            src={item.avatar}
                            alt="Profile"
                            className="w-8 h-8 rounded-full"
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {item.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {item.status}
                        </td>
                        <td className="px-6 py-4">
                          <button className="inline-flex px-3 py-1 rounded-lg text-md font-medium  text-[#92C96F] border border-[#92C96F] ">
                            {item.action}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <h3 className="font-semibold text-gray-900">
                    Recently Added Profiles
                  </h3>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </div>
            <div className="overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      No.
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Photo
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Cast
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Religion
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {currentProfiles.map((profile) => (
                    <tr key={profile.id}>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {profile.id}
                      </td>
                      <td className="px-6 py-4">
                        <img
                          src={profile.avatar}
                          alt="Profile"
                          className="w-8 h-8 rounded-full"
                        />
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {profile.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {profile.type}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {profile.cast}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {profile.religion}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {profile.location}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-3 py-1 rounded-lg text-md font-medium ${
                            profile.status === "Matched"
                              ? "bg-[#87CEEB] text-white"
                              : "bg-[#E68947] text-white"
                          }`}
                        >
                          {profile.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center p-6 border-t border-gray-200">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`text-sm ${
                  currentPage === 1
                    ? "text-gray-300 cursor-not-allowed"
                    : "text-gray-600 hover:text-gray-900 cursor-pointer"
                }`}
              >
                Back
              </button>
              <div className="flex items-center gap-2">
                {getPageNumbers().map((pageNum, index) =>
                  pageNum === "..." ? (
                    <span key={index} className="px-2 text-gray-400">
                      ...
                    </span>
                  ) : (
                    <button
                      key={pageNum}
                      onClick={() => goToPage(pageNum)}
                      className={`w-8 h-8 rounded text-sm font-medium ${
                        currentPage === pageNum
                          ? "bg-slate-800 text-white"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                )}
                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`text-sm ml-2 ${
                    currentPage === totalPages
                      ? "text-gray-300 cursor-not-allowed"
                      : "text-gray-600 hover:text-gray-900 cursor-pointer"
                  }`}
                >
                  Next
                </button>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Result per page</span>
                <select
                  value={resultsPerPage}
                  onChange={handleResultsPerPageChange}
                  className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={5}>05</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;