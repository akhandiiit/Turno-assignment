import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import VehicleList from "./pages/VehicleList";
import VehicleDetails from "./pages/VehicleDetails";
import Wishlist from "./pages/Wishlist";
import Bookings from "./pages/Bookings";
import AdminAddVehicle from "./pages/AdminAddVehicle";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-6xl mx-auto mt-6 px-4">
          <Routes>
            <Route path="/" element={<VehicleList />} />
            <Route path="/vehicle/:id" element={<VehicleDetails />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/admin/add" element={<AdminAddVehicle />} />
            <Route path="/dashboard" element={<Dashboard />} />

          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
