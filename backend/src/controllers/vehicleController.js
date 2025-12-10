const Vehicle = require("../models/vehicleModel");

exports.getVehicles = (req, res) => {
  res.json(Vehicle.filter(req.query));
};

exports.getVehicle = (req, res) => {
  const v = Vehicle.getById(req.params.id);
  if (!v) return res.status(404).json({ message: "Vehicle not found" });
  res.json(v);
};

exports.addVehicle = (req, res) => {
  res.status(201).json(Vehicle.add(req.body));
};

exports.getSummary = (req, res) => {
  res.json(Vehicle.getSummary());
};
