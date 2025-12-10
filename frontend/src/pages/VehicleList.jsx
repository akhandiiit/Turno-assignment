import { useEffect, useState } from "react";
import { api } from "../api";
import VehicleCard from "../components/VehicleCard";
import FilterBar from "../components/FilterBar";

export default function VehicleList() {
  const [vehicles, setVehicles] = useState([]);
  const [allVehicles, setAllVehicles] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await api.getVehicles();
      setVehicles(data);
      setAllVehicles(data);
    }
    load();
  }, []);

  const onFilter = async (query = "") => {
    const data = await api.getVehicles(query);
    setVehicles(data);
  };

  return (
    <div className="space-y-6">
      <FilterBar onFilter={onFilter} vehicles={allVehicles} />

      {vehicles.length === 0 && (
        <p className="text-center text-gray-600 text-lg font-medium">
          No vehicles match your filters.
        </p>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {vehicles.map(v => <VehicleCard key={v.id} vehicle={v} />)}
      </div>
    </div>
  );
}
