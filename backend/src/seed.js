const db = require("./db/inMemory");
const vehicleFile = require("./data/vehicles");

function seedDatabase() {
  const vehicleList = vehicleFile.vehicles;

  db.vehicles = vehicleList.map(v => ({
    ...v,
    id: db.generateId("vehicle")
  }));

  console.log("In-memory database seeded with", db.vehicles.length, "vehicles");
}

module.exports = seedDatabase;
