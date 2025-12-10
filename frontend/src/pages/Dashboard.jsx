import { useEffect, useState } from "react";
import { api } from "../api";

export default function Dashboard() {
  const [summary, setSummary] = useState({});

  useEffect(() => {
    api.getVehicleSummary().then(setSummary);
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Vehicle Inventory Summary</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {Object.entries(summary).map(([brand, count]) => (
          <div key={brand} className="p-4 bg-white rounded shadow text-center">
            <h3 className="text-xl font-semibold">{brand}</h3>
            <p className="text-gray-600">{count} vehicles</p>
          </div>
        ))}
      </div>
    </div>
  );
}
