const Bookmarks = require("../models/bookmarkModel");
const Vehicle = require("../models/vehicleModel");

exports.getBookmarks = (req, res) => {
  res.json(Bookmarks.getAll());
};

exports.addBookmark = (req, res) => {
  const { vehicleId } = req.body;

  // 1) Check if vehicle exists
  if (!Vehicle.getById(vehicleId)) {
    return res.status(404).json({
      success: false,
      message: "Vehicle not found"
    });
  }

  // 2) Check if already added
  const exists = Bookmarks.findByVehicleId(vehicleId);
  if (exists) {
    return res.json({
      success: false,
      message: "Vehicle already in wishlist"
    });
  }

  // 3) Add new bookmark
  const bookmark = Bookmarks.add(vehicleId);

  res.status(201).json({
    success: true,
    message: "Added to wishlist",
    bookmark
  });
};

exports.removeBookmark = (req, res) => {
  Bookmarks.remove(req.params.id);
  res.json({ success: true, message: "Bookmark removed" });
};
