import { Link } from "react-router-dom";

export default function VehicleCard({ vehicle }) {
  return (
    <div
      className="
        bg-white shadow-md rounded-xl overflow-hidden 
        hover:shadow-xl hover:scale-[1.02] transition-all duration-300
        border border-gray-100
      "
    >
      {/* Image */}
      <div className="relative">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-40 object-cover"
        />

        {/* Fuel Tag */}
        <span
          className="
            absolute top-2 left-2 bg-black/60 text-white 
            text-xs px-2 py-1 rounded-full 
          "
        >
          {vehicle.fuel}
        </span>

        {/* Price Badge */}
        <span
          className="
            absolute bottom-2 right-2 bg-green-600 text-white 
            text-xs px-3 py-1 rounded-full shadow
          "
        >
          ₹ {vehicle.price.toLocaleString()}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-800 truncate">
          {vehicle.brand} {vehicle.name}
        </h2>

        <p className="text-gray-500 text-sm mt-1 mb-3">
          {vehicle.description?.slice(0, 45)}...
        </p>

        <Link to={`/vehicle/${vehicle.id}`}>
          <button
            className="
              bg-blue-600 hover:bg-blue-700 
              text-white px-4 py-2 rounded-lg 
              w-full transition font-medium cursor-pointer
            "
          >
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}
