const db = require("../db/inMemory");

exports.getAll = () => db.bookmarks;

exports.findByVehicleId = (vehicleId) => {
  return db.bookmarks.find(b => b.vehicleId == vehicleId);
};

exports.add = (vehicleId) => {
  const entry = {
    id: db.generateId("bookmark"),
    vehicleId
  };
  db.bookmarks.push(entry);
  return entry;
};

exports.remove = (id) => {
  db.bookmarks = db.bookmarks.filter(b => b.id != id);
  return true;
};
