// import { useState } from "react";
// import api from "../axios";

// export default function Ingest() {
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//     setMessage("");
//   };

//   const handleUpload = async () => {
//     if (!file) {
//       setMessage("Please select a CSV file first.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       setLoading(true);
//       setMessage("");
//       const response = await api.post("/ingest", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setMessage(response.data.success ? "✅ File uploaded successfully!" : `❌ ${response.data.message}`);
//     } catch {
//       setMessage("❌ Error uploading file. Check backend connection.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-lg mx-auto">
//       <h2 className="text-xl font-semibold mb-4">Upload Your Sales Data</h2>
//       <input type="file" accept=".csv" onChange={handleFileChange} className="mb-4" />
//       <button
//         onClick={handleUpload}
//         disabled={loading}
//         className={`w-full px-4 py-2 rounded text-white font-semibold ${
//           loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
//         }`}
//       >
//         {loading ? "Uploading..." : "Upload"}
//       </button>
//       {message && <p className="mt-4 text-center">{message}</p>}
//     </div>
//   );
// }


import React, { useState } from "react";
import axios from "axios";

const Ingest = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [previewData, setPreviewData] = useState([]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage("");
    setPreviewData([]);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    setMessage("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/ingest", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.success) {
        setMessage("✅ File uploaded successfully!");
        setPreviewData(response.data.preview || []);
      } else {
        setMessage(`❌ Error: ${response.data.message}`);
      }
    } catch (error) {
      console.error("Upload failed:", error);
      setMessage("❌ Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">📂 Upload Sales Data</h1>

        {/* File Input */}
        <div className="mb-4">
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="w-full border border-gray-300 p-2 rounded-md cursor-pointer"
          />
        </div>

        {/* Upload Button */}
        <div className="flex justify-center">
          <button
            onClick={handleUpload}
            disabled={uploading}
            className={`px-6 py-2 rounded-lg text-white font-semibold ${
              uploading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>

        {/* Message */}
        {message && (
          <p className="text-center mt-4 font-medium text-gray-700">{message}</p>
        )}

        {/* Preview Table */}
        {previewData.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-2">📊 Data Preview:</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead>
                  <tr className="bg-gray-200 text-left">
                    {Object.keys(previewData[0]).map((key) => (
                      <th key={key} className="px-4 py-2 border-b">{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {previewData.slice(0, 5).map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      {Object.values(row).map((val, i) => (
                        <td key={i} className="px-4 py-2 border-b">{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-sm text-gray-500 mt-2">Showing first 5 rows...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Ingest;
