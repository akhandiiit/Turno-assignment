import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../api";

export default function VehicleDetails() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);

  // FORM STATE
  const [showForm, setShowForm] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    async function load() {
      const data = await api.getVehicle(id);
      setVehicle(data);
    }
    load();
  }, [id]);

  if (!vehicle)
    return <p className="text-center mt-10 text-gray-500 text-lg">Loading...</p>;

  // HANDLE BOOKING FORM SUBMISSION
  const submitBooking = async (e) => {
    e.preventDefault();

    await api.bookVehicle({
      vehicleId: vehicle.id,
      customerName,
      phone
    });

    alert("Booking Successful!");

    setCustomerName("");
    setPhone("");
    setShowForm(false);
  };
const handleAddToWishlist = async () => {
  const res = await api.addBookmark(vehicle.id);
  alert(res.message);
};
  return (
    <div className="mx-auto p-4">

      {/* ======= Banner ======= */}
      <div className="relative rounded-xl overflow-hidden shadow-lg">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-84 object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

        <div className="absolute bottom-3 left-4 text-white">
          <h1 className="text-5xl font-bold tracking-wide drop-shadow-xl">
            {vehicle.brand} {vehicle.name}
          </h1>

          {/* Fuel + Price */}
          <div className="flex gap-2 mt-4">
            <span className="px-3 py-1 text-xs rounded-full bg-blue-700 text-white font-semibold">
              {vehicle.fuel}
            </span>

            <span className="px-3 py-1 text-xs rounded-full bg-green-700 text-white font-semibold">
              ₹ {vehicle.price.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* ======= Unified Details Card ======= */}
      <div className="mt-5 bg-white/90 backdrop-blur-xl shadow-lg rounded-xl p-6 border border-gray-100">

        {/* Overview */}
        <h2 className="text-xl font-bold text-gray-800 mb-1">Overview</h2>
        <p className="text-gray-700 text-base leading-relaxed mb-4">
          {vehicle.description}
        </p>

        {/* Specifications */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Key Specifications</h3>
        <div className="grid grid-cols-4 gap-3 mb-6 text-gray-700">

          <div className="p-3 rounded-md bg-gray-50 border">
            <p className="font-semibold text-sm">Fuel Type</p>
            <p className="text-xs opacity-80 mt-1">{vehicle.fuel}</p>
          </div>

          <div className="p-3 rounded-md bg-gray-50 border">
            <p className="font-semibold text-sm">Price</p>
            <p className="text-xs opacity-80 mt-1">
              ₹ {vehicle.price.toLocaleString()}
            </p>
          </div>

          <div className="p-3 rounded-md bg-gray-50 border">
            <p className="font-semibold text-sm">Brand</p>
            <p className="text-xs opacity-80 mt-1">{vehicle.brand}</p>
          </div>

          <div className="p-3 rounded-md bg-gray-50 border">
            <p className="font-semibold text-sm">Model</p>
            <p className="text-xs opacity-80 mt-1">{vehicle.name}</p>
          </div>

        </div>

        {/* ======= Buttons ======= */}
        <div className="flex gap-4 mt-3">

          <button
            onClick={handleAddToWishlist}
            className="
              flex-1 px-5 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 
              text-white font-semibold shadow hover:shadow-lg 
              transition-all duration-300 cursor-pointer
            "
          >
            Add to Wishlist
          </button>

          <button
            onClick={() => setShowForm(true)}
            className="
              flex-1 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 
              text-white font-semibold shadow hover:shadow-lg 
              transition-all duration-300 cursor-pointer
            "
          >
            Book Now
          </button>

        </div>

        {/* ======= BOOKING FORM ======= */}
        {showForm && (
          <form
            onSubmit={submitBooking}
            className="mt-6 p-4 bg-gray-50 border rounded-xl shadow-inner"
          >
            <h3 className="text-lg font-semibold mb-3">Complete Your Booking</h3>

            <input
              type="text"
              placeholder="Your Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full p-2 border rounded mb-3"
              required
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2 border rounded mb-3"
              required
            />

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold"
            >
              Confirm Booking
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
