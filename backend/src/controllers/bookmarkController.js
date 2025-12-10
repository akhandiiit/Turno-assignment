const Bookmarks = require("../models/bookmarkModel");
const Vehicle = require("../models/vehicleModel");

exports.getBookmarks = (req, res) => {
  res.json(Bookmarks.getAll());
};

exports.addBookmark = (req, res) => {
  const { vehicleId } = req.body;
  if (!Vehicle.getById(vehicleId))
    return res.status(404).json({ message: "Vehicle not found" });

  res.json(Bookmarks.add(vehicleId));
};

exports.removeBookmark = (req, res) => {
  Bookmarks.remove(req.params.id);
  res.json({ success: true });
};
