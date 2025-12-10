const db = require("../db/inMemory");

exports.getAll = () => db.bookings;

exports.add = (data) => {
  const entry = {
    id: db.generateId("booking"),
    ...data
  };
  db.bookings.push(entry);
  return entry;
};
