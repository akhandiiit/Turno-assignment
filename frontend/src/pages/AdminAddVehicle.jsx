import { useState } from "react";
import { api } from "../api";

export default function AdminAddVehicle() {
  const [form, setForm] = useState({
    brand: "",
    name: "",
    fuel: "",
    image: "",
    price: "",
    description: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const update = (key, value) => {
    setForm({ ...form, [key]: value });
    setErrors({ ...errors, [key]: "" }); // clear error
  };

  // ===== Validation Logic =====
  const validate = () => {
    let err = {};

    if (!form.brand.trim()) err.brand = "Brand is required";
    if (!form.name.trim()) err.name = "Model name is required";
    if (!form.fuel.trim()) err.fuel = "Fuel type is required";

    if (!form.price) err.price = "Price is required";
    else if (form.price < 50000) err.price = "Price must be at least ₹50,000";

    if (!form.description.trim())
      err.description = "Description cannot be empty";

    if (form.image && !/^https?:\/\/.+\.(jpg|jpeg|png|webp)?/i.test(form.image)) {
      err.image = "Invalid image URL";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      await api.addVehicle({
        ...form,
        price: Number(form.price),
      });

      alert("Vehicle added successfully!");

      // Reset form
      setForm({
        brand: "",
        name: "",
        fuel: "",
        image: "",
        price: "",
        description: ""
      });
    } catch (err) {
      alert("Failed to add vehicle. Try again.");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white shadow-lg rounded-xl p-6 max-w-xl mx-auto space-y-4"
    >
      <h2 className="text-2xl font-bold mb-2">Add New Vehicle</h2>

      {/* BRAND */}
      <div>
        <input
          placeholder="Brand"
          className="border p-2 w-full rounded"
          value={form.brand}
          onChange={(e) => update("brand", e.target.value)}
        />
        {errors.brand && (
          <p className="text-red-600 text-sm mt-1">{errors.brand}</p>
        )}
      </div>

      {/* NAME */}
      <div>
        <input
          placeholder="Model Name"
          className="border p-2 w-full rounded"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
        />
        {errors.name && (
          <p className="text-red-600 text-sm mt-1">{errors.name}</p>
        )}
      </div>

      {/* FUEL */}
      <div>
        <input
          placeholder="Fuel (Petrol / Diesel / Electric)"
          className="border p-2 w-full rounded"
          value={form.fuel}
          onChange={(e) => update("fuel", e.target.value)}
        />
        {errors.fuel && (
          <p className="text-red-600 text-sm mt-1">{errors.fuel}</p>
        )}
      </div>

      {/* IMAGE */}
      <div>
        <input
          placeholder="Image URL (optional)"
          className="border p-2 w-full rounded"
          value={form.image}
          onChange={(e) => update("image", e.target.value)}
        />
        {errors.image && (
          <p className="text-red-600 text-sm mt-1">{errors.image}</p>
        )}
      </div>

      {/* PRICE */}
      <div>
        <input
          type="number"
          placeholder="Price"
          className="border p-2 w-full rounded"
          value={form.price}
          onChange={(e) => update("price", e.target.value)}
        />
        {errors.price && (
          <p className="text-red-600 text-sm mt-1">{errors.price}</p>
        )}
      </div>

      {/* DESCRIPTION */}
      <div>
        <textarea
          placeholder="Description"
          className="border p-2 w-full rounded"
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
        />
        {errors.description && (
          <p className="text-red-600 text-sm mt-1">{errors.description}</p>
        )}
      </div>

      {/* SUBMIT BUTTON */}
      <button
        disabled={loading}
        className={`${
          loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
        } text-white px-4 py-2 rounded w-full font-semibold transition`}
      >
        {loading ? "Adding..." : "Add Vehicle"}
      </button>
    </form>
  );
}
