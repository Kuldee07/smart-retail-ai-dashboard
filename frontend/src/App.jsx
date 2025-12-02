
// import React from "react";
// import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
// import DynamicDashboard from "./pages/DynamicDashboard";
// import Home from "./pages/Home";
// import Ingest from "./pages/Ingest";
// import Forecast from "./pages/Forecast";
// import Anomaly from "./pages/Anomaly";
// import Recommendations from "./pages/Recommendations";
// function App() {
//   return (
//     <Router>
//       <div className="flex h-screen bg-gray-100">
//         {/* Sidebar */}
//         <aside className="w-64 bg-gray-800 text-white flex flex-col">
//           <div className="text-2xl font-bold p-4 border-b border-gray-700">
//             Smart Retail AI
//           </div>
//           <nav className="flex-1 p-4">
//             <ul className="space-y-3">
//               <li>
//                 <NavLink
//                   to="/"
//                   className={({ isActive }) =>
//                     `block px-3 py-2 rounded hover:bg-gray-700 ${
//                       isActive ? "bg-gray-700 font-semibold" : ""
//                     }`
//                   }
//                 >
//                   Home
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/ingest"
//                   className={({ isActive }) =>
//                     `block px-3 py-2 rounded hover:bg-gray-700 ${
//                       isActive ? "bg-gray-700 font-semibold" : ""
//                     }`
//                   }
//                 >
//                   Data Ingest
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/forecast"
//                   className={({ isActive }) =>
//                     `block px-3 py-2 rounded hover:bg-gray-700 ${
//                       isActive ? "bg-gray-700 font-semibold" : ""
//                     }`
//                   }
//                 >
//                   Forecast
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/anomaly"
//                   className={({ isActive }) =>
//                     `block px-3 py-2 rounded hover:bg-gray-700 ${
//                       isActive ? "bg-gray-700 font-semibold" : ""
//                     }`
//                   }
//                 >
//                   Anomaly Detection
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/recommendations"
//                   className={({ isActive }) =>
//                     `block px-3 py-2 rounded hover:bg-gray-700 ${
//                       isActive ? "bg-gray-700 font-semibold" : ""
//                     }`
//                   }
//                 >
//                   Recommendations
//                 </NavLink>
//               </li>
//             </ul>
//           </nav>
//         </aside>

//         {/* Main Content */}
//         <div className="flex-1 flex flex-col">
//           {/* Header */}
//           <header className="bg-white shadow p-4 flex justify-between items-center">
//             <h1 className="text-xl font-semibold">Smart Retail AI Dashboard</h1>
//           </header>

//           {/* Page Content */}
//           <main className="p-6 flex-1 overflow-auto">
//             <Routes>
//               <Route path="/dynamicdashboard" element={<DynamicDashboard />} />
//               <Route path="/" element={<Home />} />
//               <Route path="/ingest" element={<Ingest />} />
//               <Route path="/forecast" element={<Forecast />} />
//               <Route path="/anomaly" element={<Anomaly />} />
//               <Route path="/recommendations" element={<Recommendations />} />
//             </Routes>
//           </main>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;


import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DynamicDashboard from "./pages/DynamicDashboard";
import Forecast from "./pages/Forecast";
import Anomaly from "./pages/Anomaly";
import Recommendations from "./pages/Recommendations";
import Ingest from "./pages/Ingest";

export default function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <Sidebar className="w-64 bg-gray-900 text-white flex flex-col p-4 hidden md:flex">
          <h1 className="text-2xl font-bold mb-8">Smart Retail AI</h1>
          <nav className="space-y-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `block px-4 py-2 rounded ${
                  isActive ? "bg-gray-700 text-white" : "hover:bg-gray-700"
                }`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/forecast"
              className={({ isActive }) =>
                `block px-4 py-2 rounded ${
                  isActive ? "bg-gray-700 text-white" : "hover:bg-gray-700"
                }`
              }
            >
              Forecast
            </NavLink>
            <NavLink
              to="/anomaly"
              className={({ isActive }) =>
                `block px-4 py-2 rounded ${
                  isActive ? "bg-gray-700 text-white" : "hover:bg-gray-700"
                }`
              }
            >
              Anomaly Detection
            </NavLink>
            <NavLink
              to="/recommendations"
              className={({ isActive }) =>
                `block px-4 py-2 rounded ${
                  isActive ? "bg-gray-700 text-white" : "hover:bg-gray-700"
                }`
              }
            >
              Recommendations
            </NavLink>
            <NavLink
              to="/ingest"
              className={({ isActive }) =>
                `block px-4 py-2 rounded ${
                  isActive ? "bg-gray-700 text-white" : "hover:bg-gray-700"
                }`
              }
            >
              Data Ingestion
            </NavLink>
          </nav>
        </Sidebar>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <Header />

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-6">
            <Routes>
              <Route path="/" element={<DynamicDashboard />} />
              <Route path="/forecast" element={<Forecast />} />
              <Route path="/anomaly" element={<Anomaly />} />
              <Route path="/recommendations" element={<Recommendations />} />
              <Route path="/ingest" element={<Ingest />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
