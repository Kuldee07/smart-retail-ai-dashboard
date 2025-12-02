// import { useState, useEffect } from "react";
// import api from "../axios";

// export default function Recommendations() {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchRecommendations = async () => {
//       try {
//         const response = await api.get("/recommendation");
//         if (response.data.success) {
//           setData(response.data.recommendations);
//         } else {
//           setError(response.data.message);
//         }
//       } catch {
//         setError("Error fetching recommendations.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchRecommendations();
//   }, []);

//   if (loading) return <p>Loading recommendations...</p>;
//   if (error) return <p className="text-red-600">{error}</p>;

//   return (
//     <div className="bg-white p-6 rounded shadow">
//       <h2 className="text-xl font-semibold mb-4">Recommendations</h2>
//       <ul className="list-disc pl-6">
//         {data.map((rec, i) => (
//           <li key={i}>{rec}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import api from "../axios";
import { FaLightbulb } from "react-icons/fa";

export default function Recommendations() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await api.get("/recommendation");
        if (response.data.success) {
          setRecommendations(response.data.recommendations);
        } else {
          setError(response.data.message);
        }
      } catch {
        setError("Failed to load recommendations.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, []);

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4">💡 AI Recommendations</h2>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="grid gap-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className="flex items-center p-4 bg-blue-50 border-l-4 border-blue-500 rounded-md shadow hover:bg-blue-100"
            >
              <FaLightbulb className="text-blue-600 text-2xl mr-4" />
              <span className="text-gray-700">{rec}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
