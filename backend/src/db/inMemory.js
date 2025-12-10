const db = {
  vehicles: [],
  bookmarks: [],
  bookings: [],

  _ids: {
    vehicle: 1,
    bookmark: 1,
    booking: 1
  },

  generateId(type) {
    return this._ids[type]++;
  }
};

module.exports = db;
