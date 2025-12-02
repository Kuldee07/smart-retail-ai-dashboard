// import React, { useEffect, useState } from "react";
// import api from "../axios";
// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// } from "recharts";

// export default function Anomaly() {
//   const [anomalies, setAnomalies] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchAnomalies = async () => {
//       try {
//         const response = await api.get("/anomaly");
//         if (response.data.success) {
//           setAnomalies(response.data.anomalies);
//         } else {
//           setError(response.data.message);
//         }
//       } catch {
//         setError("Failed to load anomaly data.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAnomalies();
//   }, []);

//   return (
//     <div className="p-6 bg-white rounded-xl shadow-md">
//       <h2 className="text-2xl font-semibold mb-4">🚨 Detected Anomalies</h2>

//       {loading ? (
//         <p className="text-gray-500">Loading...</p>
//       ) : error ? (
//         <p className="text-red-500">{error}</p>
//       ) : anomalies.length === 0 ? (
//         <p className="text-green-600">No anomalies detected!</p>
//       ) : (
//         <>
//           <div className="h-64 mb-6">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={anomalies}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="date" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="sales" fill="#ef4444" />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>

//           <table className="w-full text-left border">
//             <thead>
//               <tr className="bg-gray-100">
//                 <th className="p-2 border">Date</th>
//                 <th className="p-2 border">Sales</th>
//               </tr>
//             </thead>
//             <tbody>
//               {anomalies.map((item, index) => (
//                 <tr key={index} className="border-t hover:bg-gray-50">
//                   <td className="p-2">{item.date}</td>
//                   <td className="p-2">{item.sales}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </>
//       )}
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export default function Anomaly() {
  const [anomalies, setAnomalies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalAnomalies, setTotalAnomalies] = useState(0);

  useEffect(() => {
    const fetchAnomalies = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/anomaly");
        const result = await response.json();

        if (result.success && Array.isArray(result.anomalies)) {
          setAnomalies(result.anomalies);
          setTotalAnomalies(result.total_anomalies || result.anomalies.length);
        } else {
          setError("No anomalies detected or invalid response.");
        }
      } catch (err) {
        console.error("Error fetching anomalies:", err);
        setError("Failed to load anomalies.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnomalies();
  }, []);

  // Extract table columns dynamically
  const columns = anomalies.length > 0 ? Object.keys(anomalies[0]) : [];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold mb-4">📢 Detected Anomalies</h2>

      {loading ? (
        <p className="text-gray-500">Loading anomalies...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : anomalies.length === 0 ? (
        <p className="text-gray-500">No anomalies detected.</p>
      ) : (
        <>
          {/* ✅ Total Anomalies Count */}
          <div className="bg-blue-100 text-blue-800 p-3 rounded-lg font-semibold mb-4">
            Total Anomalies Detected: {totalAnomalies}
          </div>

          {/* ✅ Chart Section */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Anomaly Trend (Sales)</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={anomalies}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="Date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="Sales"
                  stroke="#ff4d4d"
                  strokeWidth={2}
                  dot={{ r: 5, fill: "#ff4d4d" }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* ✅ Table Section */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Anomaly Details</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    {columns.map((col, idx) => (
                      <th key={idx} className="border px-4 py-2 text-left">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {anomalies.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      {columns.map((col, cIdx) => (
                        <td key={cIdx} className="border px-4 py-2">
                          {row[col]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
