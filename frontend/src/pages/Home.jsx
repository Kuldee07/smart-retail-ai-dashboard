export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-4 rounded shadow">📊 Sales Forecast Summary</div>
      <div className="bg-white p-4 rounded shadow">⚠ Anomaly Detection Summary</div>
      <div className="bg-white p-4 rounded shadow">💡 Recommendations Summary</div>
    </div>
  );
}
