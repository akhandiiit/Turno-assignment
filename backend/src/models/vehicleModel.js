const db = require("../db/inMemory");

exports.getAll = () => db.vehicles;

exports.getById = id => db.vehicles.find(v => v.id == id);

exports.filter = query => {
  let list = [...db.vehicles];

  if (query.brand) list = list.filter(v => v.brand.toLowerCase() === query.brand.toLowerCase());
  if (query.fuel) list = list.filter(v => v.fuel.toLowerCase() === query.fuel.toLowerCase());
  if (query.minPrice) list = list.filter(v => v.price >= Number(query.minPrice));
  if (query.maxPrice) list = list.filter(v => v.price <= Number(query.maxPrice));

  return list;
};

exports.add = data => {
  const newVehicle = {
    ...data,
    id: db.generateId("vehicle")
  };
  db.vehicles.push(newVehicle);
  return newVehicle;
};

// 🔥 NEW SUMMARY LOGIC
exports.getSummary = () => {
  const summary = {};

  db.vehicles.forEach(v => {
    summary[v.brand] = (summary[v.brand] || 0) + 1;
  });

  return summary;
};
