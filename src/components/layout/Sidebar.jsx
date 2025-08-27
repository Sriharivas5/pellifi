import React, { useState } from "react";
import { Link } from "react-router";
import logo from "../../assets/Pellifi-Logo.png";
import dashboard from "../../assets/dashboard.png";
import profiles from "../../assets/profiles.png";
import support from "../../assets/support.png";

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState("Dashboard");

  const menuItems = [
    { id: 1, name: "Dashboard", path: "/dashboard", icon: dashboard },
    { id: 2, name: "Profiles", path: "/profiles" , icon: profiles},
    { id: 3, name: "Support & Help", path: "/dashboard" , icon: support },
  ];

  return (
    <div className="min-h-screen flex">
      <div className="w-64 bg-sky-950 text-white p-6">
        <div className="mb-10">
          <img src={logo} />
        </div>

        <nav>
          <ul className="space-y-3">
            {menuItems.map((item) => (
              <li
                key={item.id}
                className={`w-full text-left py-3 px-4 rounded-3xl transition-colors ${
                  activeItem === item.name
                    ? "bg-blue-200 text-white"
                    : "text-gray-300  "
                }`}
              >
                <Link to={item.path} className="flex items-center gap-2 text-lg "
                onClick={() => setActiveItem(item.name)}
                ><img src={item?.icon} />  {item.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
