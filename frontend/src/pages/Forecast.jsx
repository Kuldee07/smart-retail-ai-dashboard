// import { useState, useEffect } from "react";
// import api from "../axios";

// export default function Forecast() {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await api.get("/forecast");
//         if (response.data.success) {
//           setData(response.data.forecast);
//         } else {
//           setError(response.data.message);
//         }
//       } catch {
//         setError("Error fetching forecast data.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   if (loading) return <p>Loading forecast...</p>;
//   if (error) return <p className="text-red-600">{error}</p>;

//   return (
//     <div className="bg-white p-6 rounded shadow">
//       <h2 className="text-xl font-semibold mb-4">Sales Forecast</h2>
//       <table className="w-full border">
//         <thead>
//           <tr>
//             <th className="border p-2">Date</th>
//             <th className="border p-2">Prediction</th>
//           </tr>
//         </thead>
//         <tbody>
//           {data.map((item, i) => (
//             <tr key={i}>
//               <td className="border p-2">{item.ds}</td>
//               <td className="border p-2">{item.yhat.toFixed(2)}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import api from "../axios";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

export default function Forecast() {
  const [forecastData, setForecastData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const response = await api.get("/forecast");
        if (response.data.success) {
          setForecastData(response.data.forecast);
        } else {
          setError(response.data.message);
        }
      } catch {
        setError("Failed to load forecast data.");
      } finally {
        setLoading(false);
      }
    };
    fetchForecast();
  }, []);

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4">📈 Sales Forecast (Next 7 Days)</h2>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <>
          <div className="h-64 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ds" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="yhat" stroke="#4f46e5" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <table className="w-full text-left border">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Prediction</th>
              </tr>
            </thead>
            <tbody>
              {forecastData.map((item, index) => (
                <tr key={index} className="border-t hover:bg-gray-50">
                  <td className="p-2">{item.ds}</td>
                  <td className="p-2">{item.yhat.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
