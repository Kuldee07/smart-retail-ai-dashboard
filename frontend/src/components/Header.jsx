// import React, { useState } from "react";
// import { Sun, Moon, Bell, User, Menu } from "lucide-react";
// import { useDarkMode } from "../hooks/useDarkMode";
// import { useSidebar } from "../hooks/useSidebar";

// const Header = () => {
//   const { isDark, toggleDarkMode } = useDarkMode();
//   const { toggleSidebar } = useSidebar();
//   const [showProfileMenu, setShowProfileMenu] = useState(false);

//   return (
//     <header className="bg-white dark:bg-gray-900 shadow-md px-4 py-3 flex justify-between items-center sticky top-0 z-50">
//       {/* Sidebar Toggle */}
//       <div className="flex items-center space-x-3">
//         <button
//           onClick={toggleSidebar}
//           className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
//         >
//           <Menu size={22} />
//         </button>
//         <h1 className="text-xl font-semibold dark:text-gray-100">
//           Smart Retail AI Dashboard
//         </h1>
//       </div>

//       {/* Actions: Dark Mode, Notifications, Profile */}
//       <div className="flex items-center space-x-4">
//         {/* Dark Mode Toggle */}
//         <button
//           onClick={toggleDarkMode}
//           className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
//         >
//           {isDark ? <Sun size={20} /> : <Moon size={20} />}
//         </button>

//         {/* Notifications */}
//         <div className="relative">
//           <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
//             <Bell size={20} />
//           </button>
//           {/* Notification dot */}
//           <span className="absolute top-1 right-1 bg-red-500 h-2 w-2 rounded-full"></span>
//         </div>

//         {/* Profile Menu */}
//         <div className="relative">
//           <button
//             className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
//             onClick={() => setShowProfileMenu(!showProfileMenu)}
//           >
//             <User size={22} />
//             <span className="hidden md:inline-block font-medium dark:text-gray-200">
//               Admin
//             </span>
//           </button>

//           {/* Dropdown Menu */}
//           {showProfileMenu && (
//             <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 shadow-lg rounded-md py-2">
//               <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200">
//                 Profile
//               </button>
//               <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200">
//                 Settings
//               </button>
//               <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200">
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


import React, { useState, useEffect } from "react";
import { Sun, Moon, Bell, User, Menu } from "lucide-react";

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Toggle dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <header className="bg-white dark:bg-gray-900 shadow-md px-6 py-4 flex justify-between items-center">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Mobile Menu */}
        <button className="md:hidden p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800">
          <Menu size={24} />
        </button>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
          Smart Retail Dashboard
        </h2>
      </div>

      {/* Search Bar */}
      <div className="hidden md:flex flex-1 max-w-lg mx-6">
        <input
          type="text"
          placeholder="Search..."
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300 dark:bg-gray-800 dark:text-white"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notification Icon */}
        <button className="relative p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800"
          >
            <User size={20} />
            <span className="hidden md:block text-gray-700 dark:text-gray-300">
              User
            </span>
          </button>
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 z-50">
              <a
                href="#"
                className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Profile
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Settings
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Logout
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
