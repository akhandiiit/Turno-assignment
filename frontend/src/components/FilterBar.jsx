import { useEffect, useState } from "react";

export default function FilterBar({ onFilter, vehicles }) {
  const [brand, setBrand] = useState("");
  const [fuel, setFuel] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [brands, setBrands] = useState([]);
  const [fuelTypes, setFuelTypes] = useState([]);

  // Always use FULL vehicle list for dropdowns
  useEffect(() => {
    if (vehicles && vehicles.length > 0) {
      const uniqBrands = [...new Set(vehicles.map(v => v.brand))];
      const uniqFuel = [...new Set(vehicles.map(v => v.fuel))];

      setBrands(uniqBrands);
      setFuelTypes(uniqFuel);
    }
  }, [vehicles]);

  const apply = () => {
    const params = [];
    if (brand) params.push(`brand=${brand}`);
    if (fuel) params.push(`fuel=${fuel}`);
    if (minPrice) params.push(`minPrice=${minPrice}`);
    if (maxPrice) params.push(`maxPrice=${maxPrice}`);

    const query = params.length ? "?" + params.join("&") : "";
    onFilter(query);
  };

  const reset = () => {
    setBrand("");
    setFuel("");
    setMinPrice("");
    setMaxPrice("");
    onFilter("");
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-4 items-end">
      
      {/* Brand Dropdown */}
      <select className="border p-2 rounded"
        value={brand} onChange={(e) => setBrand(e.target.value)}>
        <option value="">All Brands</option>
        {brands.map((b, i) => (
          <option key={i} value={b}>{b}</option>
        ))}
      </select>

      {/* Fuel Type Dropdown */}
      <select className="border p-2 rounded"
        value={fuel} onChange={(e) => setFuel(e.target.value)}>
        <option value="">Fuel Type</option>
        {fuelTypes.map((f, i) => (
          <option key={i} value={f}>{f}</option>
        ))}
      </select>

      <input type="number" className="border p-2 rounded w-32"
        placeholder="Min Price" value={minPrice}
        onChange={e => setMinPrice(e.target.value)} />

      <input type="number" className="border p-2 rounded w-32"
        placeholder="Max Price" value={maxPrice}
        onChange={e => setMaxPrice(e.target.value)} />

      <button className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
        onClick={apply}>Apply</button>

      <button className="bg-gray-400 text-white px-4 py-2 rounded cursor-pointer"
        onClick={reset}>Reset</button>

    </div>
  );
}
