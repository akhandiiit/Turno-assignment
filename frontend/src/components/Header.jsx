import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-600 shadow">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex gap-6 text-white text-lg font-semibold">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 border-b-2 border-yellow-300 pb-1"
              : "hover:text-yellow-300"
          }
        >
          Vehicles
        </NavLink>

        <NavLink
          to="/wishlist"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 border-b-2 border-yellow-300 pb-1"
              : "hover:text-yellow-300"
          }
        >
          Wishlist
        </NavLink>

        <NavLink
          to="/bookings"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 border-b-2 border-yellow-300 pb-1"
              : "hover:text-yellow-300"
          }
        >
          My Bookings
        </NavLink>

        <NavLink
          to="/admin/add"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 border-b-2 border-yellow-300 pb-1"
              : "hover:text-yellow-300"
          }
        >
          Add Vehicle
        </NavLink>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 border-b-2 border-yellow-300 pb-1"
              : "hover:text-yellow-300"
          }
        >
          Dashboard
        </NavLink>

      </nav>
    </header>
  );
}
