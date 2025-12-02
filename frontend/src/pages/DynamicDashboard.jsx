import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  ScatterChart,
  Scatter,
} from "recharts";
import { Activity, BarChart2, ArrowUpCircle, ArrowDownCircle, Download } from "lucide-react";
import { saveAs } from "file-saver";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#00C49F", "#0088FE"];

export default function DynamicDashboard() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [xAxisKey, setXAxisKey] = useState("");
  const [yAxisKeys, setYAxisKeys] = useState([]);
  const [chartType, setChartType] = useState("line");
  const [insights, setInsights] = useState([]);
  const [kpis, setKpis] = useState({ total: 0, avg: 0, max: 0, min: 0, trend: "", change: 0 });
  const [animatedKPIs, setAnimatedKPIs] = useState({ total: 0, avg: 0, max: 0 });

  // Filters
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [minValue, setMinValue] = useState("");
  const [maxValue, setMaxValue] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/get-data")
      .then((res) => res.json())
      .then((result) => {
        if (result.success && result.data) {
          setData(result.data);
          setFilteredData(result.data);
          const cols = Object.keys(result.data[0]);
          setColumns(cols);
          setXAxisKey(cols[0]);
          setYAxisKeys([cols[1]]);
          calculateKPIs(result.data, cols[1]);
          fetchAIInsights(result.data);
        }
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  const fetchAIInsights = async (dataset) => {
    try {
      const response = await fetch("http://127.0.0.1:8000/ai-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: dataset }),
      });
      const result = await response.json();
    //   if (result.success) setInsights(result.insights);
    if (result.insights && result.insights.recommendations) {
  setInsights(result.insights.recommendations);
} else {
  setInsights(["No recommendations available."]);
}
    } catch (error) {
      console.error("Error fetching AI insights:", error);
    }
  };

  const handleYAxisChange = (e) => {
    const options = Array.from(e.target.selectedOptions, (option) => option.value);
    setYAxisKeys(options);
    if (options.length > 0) {
      calculateKPIs(filteredData, options[0]);
    }
  };

  const calculateKPIs = (dataset, valueCol) => {
    const values = dataset.map((item) => parseFloat(item[valueCol]) || 0);
    const total = dataset.length;
    const avg = (values.reduce((a, b) => a + b, 0) / values.length).toFixed(2);
    const max = Math.max(...values);
    const min = Math.min(...values);

    const first = values[0];
    const last = values[values.length - 1];
    const trend = last >= first ? "up" : "down";
    const change = ((Math.abs(last - first) / first) * 100).toFixed(2);

    setKpis({ total, avg, max, min, trend, change });
    animateKPI("total", total);
    animateKPI("avg", avg);
    animateKPI("max", max);
  };

  const animateKPI = (key, target) => {
    let start = 0;
    const end = parseFloat(target);
    const duration = 800;
    const increment = end / (duration / 16);
    const animate = () => {
      start += increment;
      if (start < end) {
        setAnimatedKPIs((prev) => ({ ...prev, [key]: start.toFixed(0) }));
        requestAnimationFrame(animate);
      } else {
        setAnimatedKPIs((prev) => ({ ...prev, [key]: end }));
      }
    };
    animate();
  };

  const applyFilters = () => {
    let filtered = [...data];
    if (startDate) {
      filtered = filtered.filter((item) => new Date(item[xAxisKey]) >= new Date(startDate));
    }
    if (endDate) {
      filtered = filtered.filter((item) => new Date(item[xAxisKey]) <= new Date(endDate));
    }
    if (minValue) {
      filtered = filtered.filter((item) => parseFloat(item[yAxisKeys[0]]) >= parseFloat(minValue));
    }
    if (maxValue) {
      filtered = filtered.filter((item) => parseFloat(item[yAxisKeys[0]]) <= parseFloat(maxValue));
    }
    setFilteredData(filtered);
    calculateKPIs(filtered, yAxisKeys[0]);
  };

  const resetFilters = () => {
    setStartDate("");
    setEndDate("");
    setMinValue("");
    setMaxValue("");
    setFilteredData(data);
    calculateKPIs(data, yAxisKeys[0]);
  };

  const exportCSV = () => {
    const csv = [columns.join(","), ...filteredData.map((row) => columns.map((col) => row[col]).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "dashboard-data.csv");
  };

  const renderChart = () => {
    switch (chartType) {
      case "line":
        return (
          <LineChart data={filteredData}>
            <CartesianGrid stroke="#eee" />
            <XAxis dataKey={xAxisKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            {yAxisKeys.map((key, idx) => (
              <Line key={idx} type="monotone" dataKey={key} stroke={COLORS[idx % COLORS.length]} />
            ))}
          </LineChart>
        );
      case "bar":
        return (
          <BarChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxisKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            {yAxisKeys.map((key, idx) => (
              <Bar key={idx} dataKey={key} fill={COLORS[idx % COLORS.length]} />
            ))}
          </BarChart>
        );
      case "area":
        return (
          <AreaChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxisKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            {yAxisKeys.map((key, idx) => (
              <Area key={idx} dataKey={key} fill={COLORS[idx % COLORS.length]} stroke={COLORS[idx % COLORS.length]} />
            ))}
          </AreaChart>
        );
      case "pie":
        return (
          <PieChart>
            <Pie data={filteredData} dataKey={yAxisKeys[0]} nameKey={xAxisKey} outerRadius={100} label>
              {filteredData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        );
      case "scatter":
        return (
          <ScatterChart>
            <CartesianGrid />
            <XAxis dataKey={xAxisKey} />
            <YAxis dataKey={yAxisKeys[0]} />
            <Tooltip />
            <Legend />
            <Scatter data={filteredData} fill="#8884d8" />
          </ScatterChart>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold mb-4"> Analytics Dashboard</h2>

      {/* ✅ KPI Section */}
      <div className="sticky top-0 z-10 bg-gray-50 p-4 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
          <div>
            <h4 className="text-sm text-gray-500">Total Records</h4>
            <p className="text-2xl font-bold">{animatedKPIs.total}</p>
          </div>
          <Activity className="text-blue-500" size={28} />
        </div>
        <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
          <div>
            <h4 className="text-sm text-gray-500">Avg Value</h4>
            <p className="text-2xl font-bold">{animatedKPIs.avg}</p>
          </div>
          <BarChart2 className="text-green-500" size={28} />
        </div>
        <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
          <div>
            <h4 className="text-sm text-gray-500">Max Value</h4>
            <p className="text-2xl font-bold">{animatedKPIs.max}</p>
          </div>
          <ArrowUpCircle className="text-green-600" size={28} />
        </div>
        <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
          <div>
            <h4 className="text-sm text-gray-500">Trend</h4>
            <div className="flex items-center gap-2">
              <p
                className={`text-2xl font-bold ${kpis.trend === "up" ? "text-green-500" : "text-red-500"}`}
              >
                {kpis.trend === "up" ? "↑ Up" : "↓ Down"}
              </p>
              <span
                className={`text-xs font-semibold px-2 py-1 rounded ${
                  kpis.trend === "up" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                }`}
              >
                {kpis.change}%
              </span>
            </div>
          </div>
          {kpis.trend === "up" ? (
            <ArrowUpCircle className="text-green-500" size={28} />
          ) : (
            <ArrowDownCircle className="text-red-500" size={28} />
          )}
        </div>
      </div>

      {/* ✅ Filters */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h3 className="text-lg font-semibold mb-4">Filters</h3>
        <div className="flex flex-wrap gap-4 mb-4">
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="p-2 border rounded" />
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="p-2 border rounded" />
          <input type="number" placeholder="Min Value" value={minValue} onChange={(e) => setMinValue(e.target.value)} className="p-2 border rounded" />
          <input type="number" placeholder="Max Value" value={maxValue} onChange={(e) => setMaxValue(e.target.value)} className="p-2 border rounded" />
          <button onClick={applyFilters} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Apply</button>
          <button onClick={resetFilters} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Reset</button>
          <button onClick={exportCSV} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2">
            <Download size={18} /> Export CSV
          </button>
        </div>

        {/* ✅ Chart Options */}
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block mb-2 font-semibold">X-Axis:</label>
            <select value={xAxisKey} onChange={(e) => setXAxisKey(e.target.value)} className="p-2 border rounded">
              {columns.map((col, idx) => (
                <option key={idx} value={col}>
                  {col}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block mb-2 font-semibold">Y-Axis:</label>
            <select multiple value={yAxisKeys} onChange={handleYAxisChange} className="p-2 border rounded h-32">
              {columns
                .filter((col) => col !== xAxisKey)
                .map((col, idx) => (
                  <option key={idx} value={col}>
                    {col}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className="block mb-2 font-semibold">Chart Type:</label>
            <select value={chartType} onChange={(e) => setChartType(e.target.value)} className="p-2 border rounded">
              <option value="line">Line</option>
              <option value="bar">Bar</option>
              <option value="area">Area</option>
              <option value="pie">Pie</option>
              <option value="scatter">Scatter</option>
            </select>
          </div>
        </div>
      </div>

      {/* ✅ Chart */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-2 capitalize">{chartType} Chart</h3>
        <ResponsiveContainer width="100%" height={400}>
          {renderChart()}
        </ResponsiveContainer>
      </div>

      {/* ✅ AI Insights */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">AI-Powered Insights</h3>
        {insights.length > 0 ? (
          <ul className="list-disc pl-6">
            {insights.map((insight, idx) => (
              <li key={idx} className="mb-2">{insight}</li>
            ))}
          </ul>
        ) : (
          <p>No insights yet. Upload data first.</p>
        )}
      </div>
    </div>
  );
}
