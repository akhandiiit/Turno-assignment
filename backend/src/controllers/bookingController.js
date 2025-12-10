const Bookings = require("../models/bookingModel");
const Vehicle = require("../models/vehicleModel");

exports.getBookings = (req, res) => {
  res.json(Bookings.getAll());
};

exports.addBooking = (req, res) => {
  const { vehicleId, customerName, phone } = req.body;

  if (!Vehicle.getById(vehicleId))
    return res.status(404).json({ message: "Vehicle not found" });

  res.json(
    Bookings.add({
      vehicleId,
      customerName,
      phone,
      date: new Date().toISOString()
    })
  );
};
