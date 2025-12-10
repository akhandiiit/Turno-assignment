import { useEffect, useState } from "react";
import { api } from "../api";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await api.getBookings();
      setBookings(data);
    }
    load();
  }, []);

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mx-auto">

      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>

      {bookings.length === 0 && (
        <p className="text-gray-600">No bookings found.</p>
      )}

      {bookings.map(b => (
        <div key={b.id} className="border-b py-3">
          <p className="text-gray-800 font-medium">
            Vehicle ID: {b.vehicleId}
          </p>
          <p className="text-gray-500 text-sm">Customer: {b.customerName}</p>
        </div>
      ))}
    </div>
  );
}
