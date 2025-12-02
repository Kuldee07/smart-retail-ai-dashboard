import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart,
  AlertTriangle,
  Lightbulb,
  Upload,
  Menu,
} from "lucide-react";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { name: "Forecast", path: "/forecast", icon: <BarChart size={20} /> },
    { name: "Anomaly Detection", path: "/anomaly", icon: <AlertTriangle size={20} /> },
    { name: "Recommendations", path: "/recommendations", icon: <Lightbulb size={20} /> },
    { name: "Data Ingestion", path: "/ingest", icon: <Upload size={20} /> },
  ];

  return (
    <aside
      className={`bg-gray-900 text-white flex flex-col p-4 transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between mb-6">
        {!isCollapsed && <h1 className="text-2xl font-bold">Smart Retail AI</h1>}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded hover:bg-gray-700"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="space-y-2">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
              location.pathname === item.path
                ? "bg-blue-600"
                : "hover:bg-gray-700"
            }`}
          >
            {item.icon}
            {!isCollapsed && <span>{item.name}</span>}
          </Link>
        ))}
      </nav>

      {/* Footer (optional user info or logo) */}
      <div className="mt-auto text-center text-gray-400 text-sm">
        {!isCollapsed && <p className="mt-4">&copy; 2025 kuldeep</p>}
      </div>
    </aside>
  );
};

export default Sidebar;
